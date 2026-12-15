/*
 * Envia as fotos da pasta fotos/ para o Supabase Storage (bucket "produtos")
 * e liga cada uma ao seu produto. Rodar com `pnpm fotos`.
 *
 * - O nome do arquivo é o slug do produto: fotos/trufa-tradicional.jpg
 *   (rode o script com a pasta vazia para ver a lista de slugs).
 * - Antes de enviar, a foto é girada conforme a câmera, reduzida para até
 *   1600 px, convertida para WebP e limpa dos metadados (inclusive a
 *   localização GPS que o celular grava na foto).
 * - Para trocar uma foto, substitua o arquivo e rode de novo: a versão
 *   anterior é apagada do bucket. Fotos que não mudaram não são reenviadas.
 *
 * Precisa de NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SECRET_KEY no .env.
 */
import { createHash } from "node:crypto";
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";
import sharp from "sharp";
import { PrismaClient } from "../src/generated/prisma/client";
import { PRODUCT_IMAGES_BUCKET, supabaseUrl } from "../src/lib/storage";

config({ quiet: true });

const FOLDER = path.join(process.cwd(), "fotos");
const MAX_SIZE = 1600;
const ACCEPTED = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif", ".tif", ".tiff"]);

/** Valor de `products.image` que aponta para um arquivo do bucket (e não URL ou /public). */
function isBucketFile(image: string) {
  return !image.startsWith("/") && !/^https?:\/\//.test(image);
}

function createStorage(url: string, key: string) {
  async function call(method: string, objectPath: string, body: BodyInit, headers: Record<string, string>) {
    const response = await fetch(`${url}/storage/v1/object/${objectPath}`, {
      method,
      headers: { apikey: key, Authorization: `Bearer ${key}`, ...headers },
      body,
    });
    if (!response.ok) {
      const hint =
        response.status === 401 || response.status === 403
          ? " (confira se SUPABASE_SECRET_KEY é a chave secreta, sb_secret_..., e não a pública)"
          : "";
      throw new Error(`Supabase Storage respondeu ${response.status}${hint}: ${await response.text()}`);
    }
  }

  return {
    upload: (name: string, data: Uint8Array<ArrayBuffer>) =>
      call("POST", `${PRODUCT_IMAGES_BUCKET}/${encodeURIComponent(name)}`, data, {
        "content-type": "image/webp",
        // O nome muda a cada versão da foto, então o arquivo nunca muda: cache longo.
        "cache-control": "max-age=31536000",
        "x-upsert": "true",
      }),
    remove: (name: string) =>
      call("DELETE", PRODUCT_IMAGES_BUCKET, JSON.stringify({ prefixes: [name] }), {
        "content-type": "application/json",
      }),
  };
}

async function main() {
  const url = supabaseUrl();
  const key = process.env.SUPABASE_SECRET_KEY?.trim();
  const connectionString = process.env.DIRECT_URL || process.env.DATABASE_URL;
  if (!url || !key || !connectionString) {
    console.error(
      "Preencha no .env: NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SECRET_KEY e DIRECT_URL (veja .env.example).",
    );
    process.exitCode = 1;
    return;
  }

  const storage = createStorage(url, key);
  const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

  try {
    const products = await prisma.product.findMany({
      select: { slug: true, name: true, image: true },
      orderBy: { slug: "asc" },
    });
    const bySlug = new Map(products.map((product) => [product.slug, product]));
    const listSlugs = () => {
      console.log("\nSlugs dos produtos (nome do arquivo sem a extensão):");
      for (const product of products) {
        const mark = product.image ? "✓ tem foto " : "· sem foto ";
        console.log(`  ${mark} ${product.slug}  (${product.name})`);
      }
    };

    await mkdir(FOLDER, { recursive: true });
    const files = (await readdir(FOLDER)).filter((file) => !file.startsWith(".")).sort();
    if (files.length === 0) {
      console.log("A pasta fotos/ está vazia. Coloque nela as fotos com o slug do produto no nome,");
      console.log("ex.: fotos/trufa-tradicional.jpg, e rode `pnpm fotos` de novo.");
      listSlugs();
      return;
    }

    let sent = 0;
    let unchanged = 0;
    let skipped = 0;
    const seen = new Set<string>();

    for (const file of files) {
      const ext = path.extname(file).toLowerCase();
      const slug = path.basename(file, path.extname(file)).trim().toLowerCase();
      const product = bySlug.get(slug);

      if (ext === ".heic" || ext === ".heif") {
        console.warn(`✗ ${file}: formato HEIC não é aceito. No Mac, clique com o botão direito no`);
        console.warn("  arquivo → Ações Rápidas → Converter Imagem → JPEG, e rode de novo.");
        skipped++;
        continue;
      }
      if (!ACCEPTED.has(ext)) {
        console.warn(`✗ ${file}: use JPEG, PNG, WebP ou AVIF.`);
        skipped++;
        continue;
      }
      if (!product) {
        console.warn(`✗ ${file}: nenhum produto com o slug "${slug}".`);
        skipped++;
        continue;
      }
      if (seen.has(slug)) {
        console.warn(`✗ ${file}: já existe outra foto para "${slug}" nesta pasta (fica a primeira).`);
        skipped++;
        continue;
      }
      seen.add(slug);

      try {
        const data = await sharp(path.join(FOLDER, file))
          .rotate() // aplica a orientação da câmera (EXIF); os metadados não vão junto
          .resize({ width: MAX_SIZE, height: MAX_SIZE, fit: "inside", withoutEnlargement: true })
          .webp({ quality: 82 })
          .toBuffer();
        const hash = createHash("sha256").update(data).digest("hex").slice(0, 10);
        const name = `${slug}-${hash}.webp`;

        if (product.image === name) {
          console.log(`= ${file}: sem mudanças.`);
          unchanged++;
          continue;
        }

        await storage.upload(name, new Uint8Array(data));
        await prisma.product.update({ where: { slug }, data: { image: name } });
        console.log(`✓ ${file} → ${product.name} (${Math.round(data.length / 1024)} KB)`);
        sent++;

        const previous = product.image;
        if (previous && isBucketFile(previous)) {
          await storage.remove(previous).catch((error: unknown) => {
            console.warn(`  (não consegui apagar a foto anterior "${previous}": ${String(error)})`);
          });
        }
      } catch (error) {
        console.warn(`✗ ${file}: ${error instanceof Error ? error.message : String(error)}`);
        skipped++;
      }
    }

    console.log(`\nEnviadas: ${sent} · Sem mudanças: ${unchanged} · Com problema: ${skipped}`);
    if (sent > 0) console.log("As fotos aparecem no site em 1 a 2 minutos.");
    if (skipped > 0) {
      listSlugs();
      process.exitCode = 1;
    }
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
