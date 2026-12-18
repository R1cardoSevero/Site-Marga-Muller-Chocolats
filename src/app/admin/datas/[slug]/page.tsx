import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SeasonEditorView } from "@/components/admin/season-editor-view";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { getSeasonDefinition, isSeasonSlug, SEASON_SLUGS } from "@/config/seasons";
import { requireAdmin } from "@/lib/admin-auth";
import { getProducts } from "@/lib/catalog";
import { readProductsForAdmin, readSeasonsForAdmin } from "@/lib/seasons";

export function generateStaticParams() {
  return SEASON_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/admin/datas/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return isSeasonSlug(slug) ? { title: getSeasonDefinition(slug).name } : {};
}

export default function SeasonAdminPage({ params }: PageProps<"/admin/datas/[slug]">) {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <Link
        href="/admin"
        className="group inline-flex items-center gap-1.5 rounded-full text-sm font-medium text-cacau-700 transition-colors hover:text-cacau-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado"
      >
        <ArrowLeftIcon className="size-4 transition-transform duration-200 ease-suave group-hover:-translate-x-0.5" />
        Datas comemorativas
      </Link>
      <Suspense fallback={<EditorSkeleton />}>
        <Editor params={params} />
      </Suspense>
    </div>
  );
}

async function Editor({ params }: { params: PageProps<"/admin/datas/[slug]">["params"] }) {
  await requireAdmin();
  const { slug } = await params;
  if (!isSeasonSlug(slug)) notFound();

  const [{ manualSeason, bySlug }, adminProducts, catalog] = await Promise.all([
    readSeasonsForAdmin(),
    readProductsForAdmin(),
    getProducts(),
  ]);
  return (
    <SeasonEditorView
      slug={slug}
      manualSeason={manualSeason}
      bySlug={bySlug}
      adminProducts={adminProducts}
      catalog={catalog}
      now={new Date()}
    />
  );
}

function EditorSkeleton() {
  return (
    <div aria-busy className="mt-6 animate-pulse">
      <div className="flex items-center gap-4">
        <div className="size-14 rounded-2xl bg-cacau-100" />
        <div className="h-10 w-56 rounded-full bg-cacau-100" />
      </div>
      <div className="mt-8 h-40 rounded-3xl bg-cacau-100" />
      <div className="mt-6 h-64 rounded-3xl bg-cacau-100" />
      <div className="mt-6 h-96 rounded-3xl bg-cacau-100" />
      <span className="sr-only">Carregando…</span>
    </div>
  );
}
