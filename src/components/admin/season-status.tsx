import { getSeasonDefinition, type SeasonSlug } from "@/config/seasons";
import { cn } from "@/lib/cn";
import { formatDay, formatPeriod, isRunning, type LiveSeason } from "@/lib/season-dates";
import type { AdminSeasonRow } from "@/lib/seasons";

/*
 * Situação de cada data no painel: no ar (à mão ou pela agenda), agendada,
 * em pausa (dentro da agenda, mas outra está ligada à mão), encerrada ou sem agenda.
 */

export type SeasonStatus =
  | { kind: "no-ar"; source: "manual" }
  | { kind: "no-ar"; source: "agenda"; endsAt: Date }
  | { kind: "pausada"; by: SeasonSlug; endsAt: Date }
  | { kind: "agendada"; startsAt: Date; endsAt: Date }
  | { kind: "encerrada"; endsAt: Date }
  | { kind: "sem-agenda" };

export function seasonStatus(
  slug: SeasonSlug,
  row: AdminSeasonRow | undefined,
  live: LiveSeason | null,
  now: Date,
): SeasonStatus {
  if (live?.slug === slug) {
    return live.source === "manual"
      ? { kind: "no-ar", source: "manual" }
      : { kind: "no-ar", source: "agenda", endsAt: live.endsAt };
  }
  if (row?.startsAt && row.endsAt) {
    if (isRunning(row, now) && live) return { kind: "pausada", by: live.slug, endsAt: row.endsAt };
    if (row.startsAt > now) return { kind: "agendada", startsAt: row.startsAt, endsAt: row.endsAt };
    if (row.endsAt < now) return { kind: "encerrada", endsAt: row.endsAt };
  }
  return { kind: "sem-agenda" };
}

export function statusText(status: SeasonStatus, now: Date) {
  switch (status.kind) {
    case "no-ar":
      return status.source === "manual"
        ? "No ar, ligada à mão"
        : `No ar pela agenda, até ${formatDay(status.endsAt, now)}`;
    case "pausada":
      return `Na agenda até ${formatDay(status.endsAt, now)}, em pausa: ${getSeasonDefinition(status.by).name} está ligada à mão`;
    case "agendada":
      return `Agendada: ${formatPeriod(status.startsAt, status.endsAt, now)}`;
    case "encerrada":
      return `Encerrada em ${formatDay(status.endsAt, now)}`;
    case "sem-agenda":
      return "Sem agenda";
  }
}

/** Selo curto da situação, na lista de datas. */
export function StatusPill({ status, now }: { status: SeasonStatus; now: Date }) {
  const label =
    status.kind === "no-ar"
      ? "No ar"
      : status.kind === "agendada"
        ? formatPeriod(status.startsAt, status.endsAt, now)
        : status.kind === "pausada"
          ? "Em pausa"
          : status.kind === "encerrada"
            ? `Encerrada em ${formatDay(status.endsAt, now)}`
            : "Sem agenda";

  return (
    <span
      className={cn(
        "inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-full text-xs font-medium tabular-nums",
        status.kind === "no-ar" && "bg-cacau-900 px-3 text-creme",
        (status.kind === "agendada" || status.kind === "pausada") &&
          "border border-cacau-300 bg-white px-3 text-cacau-800",
        (status.kind === "encerrada" || status.kind === "sem-agenda") && "text-cacau-600",
      )}
    >
      {status.kind === "no-ar" && <span aria-hidden className="size-1.5 rounded-full bg-dourado" />}
      {label}
    </span>
  );
}
