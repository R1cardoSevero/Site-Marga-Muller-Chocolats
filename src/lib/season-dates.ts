import type { SeasonDefinition, SeasonSlug } from "@/config/seasons";

/*
 * Datas do painel no horário de Brasília. O Brasil não tem horário de verão
 * desde 2019, então o fuso é sempre -03:00. Funções puras: servem no servidor
 * e no navegador.
 */

export const TIME_ZONE = "America/Sao_Paulo";
const OFFSET = "-03:00";

/** "2026-12-01" (campo <input type="date">) → início do dia em Brasília. */
export function startOfDay(date: string) {
  return new Date(`${date}T00:00:00${OFFSET}`);
}

/** "2026-12-25" → último instante do dia em Brasília. */
export function endOfDay(date: string) {
  return new Date(`${date}T23:59:59.999${OFFSET}`);
}

/** Valida um texto "AAAA-MM-DD" de um campo de data. */
export function isDateInput(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  return !Number.isNaN(startOfDay(value).getTime());
}

const inputFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: TIME_ZONE,
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

/** Date → "AAAA-MM-DD" no dia de Brasília (valor de <input type="date">). */
export function toDateInput(date: Date) {
  return inputFormat.format(date);
}

const dayMonth = new Intl.DateTimeFormat("pt-BR", { timeZone: TIME_ZONE, day: "numeric", month: "short" });
const dayMonthYear = new Intl.DateTimeFormat("pt-BR", {
  timeZone: TIME_ZONE,
  day: "numeric",
  month: "short",
  year: "numeric",
});

/** "1 de dez." (com o ano quando não é o ano de `reference`). */
export function formatDay(date: Date, reference = new Date()) {
  const sameYear = toDateInput(date).slice(0, 4) === toDateInput(reference).slice(0, 4);
  return (sameYear ? dayMonth : dayMonthYear).format(date);
}

const yearOf = (date: Date) => toDateInput(date).slice(0, 4);

/** "1 de dez. a 25 de dez."; de outro ano, "14 de mar. a 28 de mar. de 2027" (o ano uma vez só). */
export function formatPeriod(startsAt: Date, endsAt: Date, reference = new Date()) {
  const start =
    yearOf(startsAt) === yearOf(endsAt) ? dayMonth.format(startsAt) : formatDay(startsAt, reference);
  return `${start} a ${formatDay(endsAt, reference)}`;
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Próximo período sugerido para a data: o deste ano, ou o do ano que vem se o
 * deste ano já terminou. Volta como valores de <input type="date">.
 */
export function suggestedPeriod(season: SeasonDefinition, now = new Date()) {
  const today = toDateInput(now);
  const year = Number(today.slice(0, 4));
  for (const candidate of [year, year + 1]) {
    const { start, end } = season.suggest(candidate);
    // Um período que vira o ano (ex.: 26/12 a 1/1) termina no ano seguinte.
    const endYear = end.month < start.month ? candidate + 1 : candidate;
    const startValue = `${candidate}-${pad(start.month)}-${pad(start.day)}`;
    const endValue = `${endYear}-${pad(end.month)}-${pad(end.day)}`;
    if (endValue >= today) return { start: startValue, end: endValue };
  }
  // Inalcançável: o período do ano que vem sempre termina depois de hoje.
  return { start: today, end: today };
}

/* ── Qual data está no ar ─────────────────────────────────────────────── */

export interface SeasonSchedule {
  slug: SeasonSlug;
  startsAt: Date | null;
  endsAt: Date | null;
}

export type LiveSeason = { slug: SeasonSlug; source: "manual" } | { slug: SeasonSlug; source: "agenda"; endsAt: Date };

export function isRunning(schedule: Pick<SeasonSchedule, "startsAt" | "endsAt">, now: Date) {
  return (
    schedule.startsAt !== null &&
    schedule.endsAt !== null &&
    schedule.startsAt <= now &&
    now <= schedule.endsAt
  );
}

/**
 * Uma data por vez: a ligada à mão vale mais que a agenda. Sem nenhuma ligada à
 * mão, vale a que está dentro do período agendado (o painel não deixa dois
 * períodos se cruzarem).
 */
export function resolveLiveSeason(
  manualSeason: SeasonSlug | null,
  schedules: SeasonSchedule[],
  now: Date,
): LiveSeason | null {
  if (manualSeason) return { slug: manualSeason, source: "manual" };
  const running = schedules.find((schedule) => isRunning(schedule, now));
  return running ? { slug: running.slug, source: "agenda", endsAt: running.endsAt! } : null;
}
