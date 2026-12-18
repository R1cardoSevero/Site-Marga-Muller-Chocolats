import { desligar, ligar } from "@/app/admin/actions";
import { AgendaForm, SectionForm, SubmitButton } from "@/components/admin/forms";
import { seasonStatus, statusText } from "@/components/admin/season-status";
import { Hero } from "@/components/home/hero";
import { SeasonBar } from "@/components/season/season-bar";
import { SeasonSection } from "@/components/season/season-section";
import { SeasonSwatch } from "@/components/season/season-swatch";
import { getSeasonDefinition, type SeasonSlug } from "@/config/seasons";
import {
  endOfDay,
  formatPeriod,
  resolveLiveSeason,
  startOfDay,
  suggestedPeriod,
  toDateInput,
} from "@/lib/season-dates";
import type { ActiveSeason, AdminSeasonRow, readProductsForAdmin } from "@/lib/seasons";
import type { Product } from "@/types/product";

const panel = "rounded-3xl border border-borda bg-white px-5 py-6 sm:px-8 sm:py-8";

/** Página de uma data no painel (os dados vêm de app/admin/datas/[slug]/page.tsx, já com o login conferido). */
export function SeasonEditorView({
  slug,
  manualSeason,
  bySlug,
  adminProducts,
  catalog,
  now,
}: {
  slug: SeasonSlug;
  manualSeason: SeasonSlug | null;
  bySlug: Map<SeasonSlug, AdminSeasonRow>;
  adminProducts: Awaited<ReturnType<typeof readProductsForAdmin>>;
  catalog: Product[];
  now: Date;
}) {
  const definition = getSeasonDefinition(slug);
  const row = bySlug.get(slug);
  const live = resolveLiveSeason(manualSeason, [...bySlug.values()], now);
  const status = seasonStatus(slug, row, live, now);
  const isLive = status.kind === "no-ar";
  const otherLive = live && live.slug !== slug ? getSeasonDefinition(live.slug) : null;

  const hasSchedule = Boolean(row?.startsAt && row.endsAt);
  const suggestion = suggestedPeriod(definition, now);
  const start = hasSchedule ? toDateInput(row!.startsAt!) : suggestion.start;
  const end = hasSchedule ? toDateInput(row!.endsAt!) : suggestion.end;

  // Prévia com o que está salvo (só produtos disponíveis aparecem no site).
  const selected = row?.productIds ?? [];
  const slugById = new Map(adminProducts.map((product) => [product.id, product.slug]));
  const bySlugCatalog = new Map(catalog.map((product) => [product.slug, product]));
  const previewSeason: ActiveSeason = {
    definition,
    source: "manual",
    title: row?.title || definition.section.title,
    description: row?.description || definition.section.description,
    products: selected.flatMap((id) => bySlugCatalog.get(slugById.get(id) ?? "") ?? []),
  };

  return (
    <>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <SeasonSwatch season={definition} className="size-14 rounded-2xl" />
        <div>
          <h1 className="font-display text-3xl text-cacau-950 sm:text-4xl">{definition.name}</h1>
          <p className="mt-1 text-cacau-600">{definition.when}</p>
        </div>
      </div>

      {/* Ligar / desligar */}
      <section aria-labelledby="no-ar" className={`mt-8 ${panel}`}>
        <h2 id="no-ar" className="font-display text-2xl text-cacau-950">
          No ar
        </h2>
        <p className="mt-2 text-cacau-700">
          {statusText(status, now)}
          {statusText(status, now).endsWith(".") ? "" : "."}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3">
          {isLive ? (
            <form action={desligar.bind(null, slug)}>
              <SubmitButton pendingLabel="Tirando do ar…">
                {status.source === "manual" ? "Desligar" : "Encerrar agora"}
              </SubmitButton>
            </form>
          ) : (
            <form action={ligar.bind(null, slug)}>
              <SubmitButton pendingLabel="Ligando…">Ligar agora</SubmitButton>
            </form>
          )}
          <p className="text-sm text-cacau-600">
            {isLive
              ? status.source === "manual"
                ? "Desligada, o site volta ao visual de sempre (ou à data agendada para hoje)."
                : "Encerrar agora termina a agenda hoje e tira a data do ar."
              : otherLive
                ? `Ligar agora tira ${otherLive.name} do ar.`
                : "Fica no ar até você desligar."}
          </p>
        </div>
      </section>

      {/* Agenda */}
      <section aria-labelledby="agenda" className={`mt-6 ${panel}`}>
        <h2 id="agenda" className="font-display text-2xl text-cacau-950">
          Agenda
        </h2>
        <p className="mt-2 max-w-2xl text-cacau-700">
          A data liga sozinha à meia-noite do primeiro dia e desliga no fim do último (horário de Brasília).
          Os períodos de datas diferentes não podem se cruzar.
        </p>
        <div className="mt-6 max-w-xl">
          <AgendaForm
            key={`${start}-${end}`}
            slug={slug}
            start={start}
            end={end}
            hasSchedule={hasSchedule}
            suggestion={formatPeriod(startOfDay(suggestion.start), endOfDay(suggestion.end), now)}
          />
        </div>
      </section>

      {/* Seção especial */}
      <section aria-labelledby="secao" className={`mt-6 ${panel}`}>
        <h2 id="secao" className="font-display text-2xl text-cacau-950">
          Seção especial
        </h2>
        <p className="mt-2 max-w-2xl text-cacau-700">
          Aparece na página inicial, logo abaixo do topo, enquanto a data estiver no ar. Sem produtos
          escolhidos, ela não aparece (o site fica só enfeitado).
        </p>
        <div className="mt-6">
          <SectionForm
            slug={slug}
            title={row?.title ?? ""}
            description={row?.description ?? ""}
            defaultTitle={definition.section.title}
            defaultDescription={definition.section.description}
            products={adminProducts.map((product) => ({
              id: product.id,
              name: product.name,
              category: product.category.name,
              available: product.available,
            }))}
            selected={selected}
          />
        </div>
      </section>

      {/* Prévia */}
      <section aria-labelledby="previa" className="mt-12">
        <h2 id="previa" className="font-display text-2xl text-cacau-950">
          Prévia
        </h2>
        <p className="mt-2 max-w-2xl text-cacau-700">
          Assim fica o começo da página inicial com {definition.name} no ar. A faixa do alto aparece em
          todas as páginas da loja.
        </p>
        <div
          data-season={slug}
          inert
          className="mt-6 overflow-hidden rounded-3xl border border-borda bg-creme"
        >
          <SeasonBar season={previewSeason} preview />
          <Hero season={previewSeason} preview />
          {previewSeason.products.length > 0 ? (
            <SeasonSection season={previewSeason} preview />
          ) : (
            <p className="px-6 py-10 text-center text-sm text-cacau-600">
              A seção especial aparece aqui quando você escolher os produtos dela.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
