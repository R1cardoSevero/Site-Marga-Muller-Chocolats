"use server";

import { refresh, updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { getSeasonDefinition, isSeasonSlug, type SeasonSlug } from "@/config/seasons";
import { requireAdmin } from "@/lib/admin-auth";
import { prisma } from "@/lib/prisma";
import { endOfDay, formatPeriod, isDateInput, isRunning, startOfDay } from "@/lib/season-dates";
import { SEASON_TAG } from "@/lib/seasons";
import { createSupabaseServerClient } from "@/lib/supabase/server";

/*
 * Ações do painel. Cada uma confere o login de novo (requireAdmin): uma Server
 * Action é um endereço público, e o que a tela esconde não protege nada.
 * Depois de salvar, updateTag(SEASON_TAG) faz o site mostrar a mudança na hora.
 */

export interface FormState {
  status: "idle" | "ok" | "erro";
  message: string;
}

const ok = (message: string): FormState => ({ status: "ok", message });
const erro = (message: string): FormState => ({ status: "erro", message });

function publish() {
  updateTag(SEASON_TAG);
  refresh();
}

function checkSlug(slug: unknown): SeasonSlug {
  if (!isSeasonSlug(slug)) throw new Error("Data comemorativa desconhecida.");
  return slug;
}

/* ── Login ──────────────────────────────────────────────────────────────── */

export async function entrar(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("senha") ?? "");
  if (!email || !password) return erro("Preencha o e-mail e a senha.");

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    if (error?.status === 429) return erro("Muitas tentativas. Espere alguns minutos e tente de novo.");
    return erro("E-mail ou senha incorretos.");
  }
  if (data.user.app_metadata?.role !== "admin") {
    await supabase.auth.signOut();
    return erro("Esta conta não tem acesso ao painel.");
  }
  redirect("/admin");
}

export async function sair() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/entrar");
}

/* ── Ligar e desligar ───────────────────────────────────────────────────── */

/** Liga a data à mão. Uma por vez: a que estava ligada à mão sai do ar. */
export async function ligar(slug: string) {
  await requireAdmin();
  const season = checkSlug(slug);
  await prisma.storeSettings.upsert({
    where: { id: 1 },
    create: { id: 1, manualSeason: season },
    update: { manualSeason: season },
  });
  publish();
}

/**
 * Tira a data do ar agora: desliga a ligada à mão e, se ela estiver dentro do
 * período agendado, encerra a agenda neste instante (senão ela voltaria sozinha).
 */
export async function desligar(slug: string) {
  await requireAdmin();
  const season = checkSlug(slug);
  const now = new Date();

  await prisma.$transaction(async (tx) => {
    await tx.storeSettings.updateMany({
      where: { id: 1, manualSeason: season },
      data: { manualSeason: null },
    });
    const row = await tx.season.findUnique({ where: { slug: season }, select: { startsAt: true, endsAt: true } });
    if (row && isRunning(row, now)) {
      // O começo fica um instante antes do fim (a tabela exige fim > começo).
      const startsAt = row.startsAt! < now ? row.startsAt! : new Date(now.getTime() - 1000);
      await tx.season.update({ where: { slug: season }, data: { startsAt, endsAt: now } });
    }
  });
  publish();
}

/* ── Agenda ─────────────────────────────────────────────────────────────── */

export async function salvarAgenda(slug: string, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const season = checkSlug(slug);
  const start = formData.get("inicio");
  const end = formData.get("fim");

  if (!isDateInput(start) || !isDateInput(end)) return erro("Escolha o primeiro e o último dia.");
  const startsAt = startOfDay(start);
  const endsAt = endOfDay(end);
  if (endsAt <= startsAt) return erro("O último dia precisa ser depois do primeiro.");
  if (endsAt < new Date()) return erro("Esse período já passou. Escolha datas a partir de hoje.");

  // Uma data por vez: os períodos agendados não podem se cruzar.
  const clash = await prisma.season.findFirst({
    where: { slug: { not: season }, startsAt: { not: null, lte: endsAt }, endsAt: { gte: startsAt } },
    select: { slug: true, startsAt: true, endsAt: true },
  });
  if (clash && isSeasonSlug(clash.slug)) {
    const other = getSeasonDefinition(clash.slug);
    return erro(
      `Esse período cruza com ${other.name} (${formatPeriod(clash.startsAt!, clash.endsAt!)}). Ajuste as datas para ficar uma data por vez.`,
    );
  }

  await prisma.season.upsert({
    where: { slug: season },
    create: { slug: season, startsAt, endsAt },
    update: { startsAt, endsAt },
  });
  publish();
  return ok(`Agendado: ${formatPeriod(startsAt, endsAt)}.`);
}

export async function removerAgenda(slug: string) {
  await requireAdmin();
  const season = checkSlug(slug);
  await prisma.season.updateMany({ where: { slug: season }, data: { startsAt: null, endsAt: null } });
  publish();
}

/* ── Seção especial ─────────────────────────────────────────────────────── */

const TITLE_MAX = 80;
const DESCRIPTION_MAX = 280;

export async function salvarSecao(slug: string, _prev: FormState, formData: FormData): Promise<FormState> {
  await requireAdmin();
  const season = checkSlug(slug);
  const title = String(formData.get("titulo") ?? "").trim();
  const description = String(formData.get("texto") ?? "").trim();
  if (title.length > TITLE_MAX) return erro(`O título pode ter até ${TITLE_MAX} letras.`);
  if (description.length > DESCRIPTION_MAX) return erro(`O texto pode ter até ${DESCRIPTION_MAX} letras.`);

  const requested = [...new Set(formData.getAll("produtos").map(Number).filter(Number.isInteger))];
  const existing = await prisma.product.findMany({ where: { id: { in: requested } }, select: { id: true } });
  const known = new Set(existing.map((product) => product.id));
  const productIds = requested.filter((id) => known.has(id));

  await prisma.$transaction([
    prisma.season.upsert({
      where: { slug: season },
      create: { slug: season, title: title || null, description: description || null },
      update: { title: title || null, description: description || null },
    }),
    prisma.seasonProduct.deleteMany({ where: { seasonSlug: season } }),
    prisma.seasonProduct.createMany({
      data: productIds.map((productId, position) => ({ seasonSlug: season, productId, position })),
    }),
  ]);
  publish();

  if (productIds.length === 0) return ok("Salvo. Sem produtos escolhidos, a seção especial não aparece no site.");
  return ok(
    productIds.length === 1 ? "Salvo. 1 produto na seção especial." : `Salvo. ${productIds.length} produtos na seção especial.`,
  );
}
