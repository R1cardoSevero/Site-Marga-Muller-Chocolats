import { Suspense } from "react";
import { DashboardView } from "@/components/admin/dashboard-view";
import { requireAdmin } from "@/lib/admin-auth";
import { readSeasonsForAdmin } from "@/lib/seasons";

export default function AdminPage() {
  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <Suspense fallback={<DashboardSkeleton />}>
        <Dashboard />
      </Suspense>
    </div>
  );
}

async function Dashboard() {
  const admin = await requireAdmin();
  const { manualSeason, bySlug } = await readSeasonsForAdmin();
  return <DashboardView email={admin.email} manualSeason={manualSeason} bySlug={bySlug} now={new Date()} />;
}

function DashboardSkeleton() {
  return (
    <div aria-busy className="animate-pulse">
      <div className="h-10 w-72 max-w-full rounded-full bg-cacau-100" />
      <div className="mt-4 h-5 w-full max-w-xl rounded-full bg-cacau-100" />
      <div className="mt-12 h-36 rounded-3xl bg-cacau-100" />
      <div className="mt-12 h-[36rem] rounded-3xl bg-cacau-100" />
      <span className="sr-only">Carregando o painel…</span>
    </div>
  );
}
