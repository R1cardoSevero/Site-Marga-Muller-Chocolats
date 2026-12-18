/*
 * Cria (ou atualiza) a conta de administrador do painel /admin no Supabase Auth.
 * Rodar no Terminal com `pnpm admin`. Pergunta o e-mail e a senha (a senha não
 * aparece na tela). Rodar de novo com o mesmo e-mail troca a senha.
 *
 * A conta ganha app_metadata.role = "admin", que só a chave secreta consegue
 * gravar: é isso que o painel confere (src/lib/admin-auth.ts).
 *
 * Precisa de NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SECRET_KEY no .env.
 */
import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { createClient } from "@supabase/supabase-js";
import { config } from "dotenv";

config({ quiet: true });

const MIN_PASSWORD = 10;

/** Lê uma linha sem mostrar o que é digitado. */
async function askHidden(question: string): Promise<string> {
  stdout.write(question);
  if (!stdin.isTTY) {
    const rl = createInterface({ input: stdin });
    const line = await new Promise<string>((resolve) => rl.once("line", resolve));
    rl.close();
    return line;
  }
  stdin.setRawMode(true);
  stdin.resume();
  stdin.setEncoding("utf8");
  return new Promise((resolve, reject) => {
    let value = "";
    const onData = (char: string) => {
      if (char === "\r" || char === "\n" || char === "\u0004") {
        stdin.setRawMode(false);
        stdin.pause();
        stdin.off("data", onData);
        stdout.write("\n");
        resolve(value);
      } else if (char === "\u0003") {
        stdin.setRawMode(false);
        reject(new Error("Cancelado."));
      } else if (char === "\u007f" || char === "\b") {
        value = value.slice(0, -1);
      } else {
        value += char;
      }
    };
    stdin.on("data", onData);
  });
}

async function main() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const secret = process.env.SUPABASE_SECRET_KEY;
  if (!url || !secret) {
    throw new Error("Preencha NEXT_PUBLIC_SUPABASE_URL e SUPABASE_SECRET_KEY no .env.");
  }

  const rl = createInterface({ input: stdin, output: stdout });
  const email = (await rl.question("E-mail do administrador: ")).trim().toLowerCase();
  rl.close();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("E-mail inválido.");

  const password = await askHidden(`Senha (pelo menos ${MIN_PASSWORD} caracteres): `);
  if (password.length < MIN_PASSWORD) throw new Error(`A senha precisa ter pelo menos ${MIN_PASSWORD} caracteres.`);
  const repeat = await askHidden("Repita a senha: ");
  if (repeat !== password) throw new Error("As senhas não são iguais.");

  const supabase = createClient(url, secret, { auth: { autoRefreshToken: false, persistSession: false } });

  // Procura a conta pelo e-mail (a loja tem poucas contas; 1000 por página basta).
  const { data: list, error: listError } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
  if (listError) throw listError;
  const existing = list.users.find((user) => user.email?.toLowerCase() === email);

  if (existing) {
    const { error } = await supabase.auth.admin.updateUserById(existing.id, {
      password,
      email_confirm: true,
      app_metadata: { ...existing.app_metadata, role: "admin" },
    });
    if (error) throw error;
    console.log(`Pronto: ${email} agora é administrador, com a senha nova.`);
  } else {
    const { error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
      app_metadata: { role: "admin" },
    });
    if (error) throw error;
    console.log(`Pronto: conta de administrador criada para ${email}.`);
  }
  console.log("Entre no painel em /admin/entrar.");
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
});
