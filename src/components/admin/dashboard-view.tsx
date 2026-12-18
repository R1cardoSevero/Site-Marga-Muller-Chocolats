import Link from "next/link";
import { desligar, sair } from "@/app/admin/actions";
import { SubmitButton } from "@/components/admin/forms";
import { seasonStatus, statusText, StatusPill } from "@/components/admin/season-status";
import { Ornament } from "@/components/season/ornament";
import { SeasonSwatch } from "@/components/season/season-swatch";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRightIcon } from "@/components/ui/icons";
import { getSeasonDefinition, SEASONS, type SeasonSlug } from "@/config/seasons";
import { formatPeriod, resolveLiveSeason, type SeasonSchedule } from "@/lib/season-dates";
import type { AdminSeasonRow } from "@/lib/seasons";

const productsText = (count: number) => (count === 1 ? "1 produto" : `${count} produtos`);

/** Tela principal do painel (os dados vêm de app/admin/page.tsx, já com o login conferido). */
export function DashboardView({
  email,
  manualSeason,
  bySlug,
  now,
}: {
  email: string;
  manualSeason: SeasonSlug | null;
  bySlug: Map<SeasonSlug, AdminSeasonRow>;
  now: Date;
}) {
  const schedules: SeasonSchedule[] = [...bySlug.values()];
  const live = resolveLiveSeason(manualSeason, schedules, now);
  const liveDefinition = live && getSeasonDefinition(live.slug);
  const liveRow = live ? bySlug.get(live.slug) : undefined;
  const nextScheduled = schedules
    .filter((schedule) => schedule.startsAt && schedule.endsAt && schedule.startsAt > now)
    .sort((a, b) => a.startsAt!.getTime() - b.startsAt!.getTime())[0];

  return (
    <>
      <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
        <div className="max-w-2xl">
          <h1 className="font-display text-3xl text-cacau-950 sm:text-4xl">Datas comemorativas</h1>
          <p className="mt-3 leading-relaxed text-cacau-700">
            Ligue uma data para enfeitar o site e mostrar, na página inicial, uma seção especial com os
            produtos que você escolher. Fica no ar uma data por vez: a ligada à mão vale mais que a agenda.
          </p>
        </div>
        <form action={sair} className="flex items-center gap-3">
          {email && <span className="hidden text-sm text-cacau-600 sm:inline">{email}</span>}
          <SubmitButton variant="outline" size="sm" pendingLabel="Saindo…">
            Sair
          </SubmitButton>
        </form>
      </div>

      {/* No ar agora */}
      <section aria-labelledby="agora" className="mt-10">
        <h2 id="agora" className="font-display text-2xl text-cacau-950">
          No site agora
        </h2>
        {live && liveDefinition ? (
          <div
            data-season={live.slug}
            className="mt-4 overflow-hidden rounded-3xl border border-borda bg-white"
          >
            <div className="flex items-center gap-4 bg-temporada-escuro px-5 py-5 text-creme sm:px-6">
              <span style={{ "--temporada-1": "var(--temporada-brilho)" } as React.CSSProperties}>
                <Ornament name={liveDefinition.icon} tone={1} className="size-9" />
              </span>
              <div>
                <p className="font-display text-2xl">{liveDefinition.name}</p>
                <p className="mt-0.5 text-sm text-creme/85">
                  {statusText(
                    live.source === "manual"
                      ? { kind: "no-ar", source: "manual" }
                      : { kind: "no-ar", source: "agenda", endsAt: live.endsAt },
                    now,
                  )}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-6">
              <p className="text-sm text-cacau-700">
                {(liveRow?.productIds.length ?? 0) === 0
                  ? "A seção especial não aparece: escolha os produtos dela."
                  : `A página inicial mostra a seção especial com ${productsText(liveRow!.productIds.length)}.`}
              </p>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={`/admin/datas/${live.slug}`} variant="outline" size="sm">
                  Editar {liveDefinition.name}
                </ButtonLink>
                <form action={desligar.bind(null, live.slug)}>
                  <SubmitButton size="sm" pendingLabel="Tirando do ar…">
                    {live.source === "manual" ? "Desligar" : "Encerrar agora"}
                  </SubmitButton>
                </form>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 rounded-3xl border border-borda bg-white px-5 py-5 sm:px-6">
            <p className="text-cacau-800">Nenhuma data no ar. O site está com o visual de sempre.</p>
            {nextScheduled && (
              <p className="mt-1 text-sm text-cacau-600">
                Próxima na agenda: {getSeasonDefinition(nextScheduled.slug).name},{" "}
                {formatPeriod(nextScheduled.startsAt!, nextScheduled.endsAt!, now)}.
              </p>
            )}
          </div>
        )}
      </section>

      {/* Todas */}
      <section aria-labelledby="todas" className="mt-12">
        <h2 id="todas" className="font-display text-2xl text-cacau-950">
          Todas as datas
        </h2>
        <p className="mt-2 text-sm text-cacau-600">Na ordem do calendário. Abra uma data para ligar, agendar e escolher os produtos.</p>
        <ul className="mt-5 divide-y divide-borda overflow-hidden rounded-3xl border border-borda bg-white">
          {SEASONS.map((season) => {
            const row = bySlug.get(season.slug);
            const status = seasonStatus(season.slug, row, live, now);
            const count = row?.productIds.length ?? 0;
            return (
              <li key={season.slug}>
                <Link
                  href={`/admin/datas/${season.slug}`}
                  className="group flex items-center gap-4 px-4 py-3.5 transition-colors duration-200 hover:bg-cacau-50 focus-visible:bg-cacau-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-dourado sm:px-6"
                >
                  <SeasonSwatch season={season} />
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-lg text-cacau-950">{season.name}</span>
                    <span className="block text-sm text-cacau-600">
                      {season.when} · {productsText(count)}
                    </span>
                    <span className="mt-1.5 block sm:hidden">
                      <StatusPill status={status} now={now} />
                    </span>
                  </span>
                  <span className="hidden sm:block">
                    <StatusPill status={status} now={now} />
                  </span>
                  <ArrowRightIcon className="size-4.5 shrink-0 text-cacau-400 transition-transform duration-200 ease-suave group-hover:translate-x-0.5 group-hover:text-cacau-900" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
