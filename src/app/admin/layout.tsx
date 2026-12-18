import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/ui/icons";

export const metadata: Metadata = {
  title: { default: "Painel", template: "%s · Painel | Marga Muller Chocolats" },
  robots: { index: false, follow: false },
};

/* Painel da loja: sem o cabeçalho, o carrinho e os enfeites da loja. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <header className="border-b border-borda bg-white">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-8">
          <Link
            href="/admin"
            className="flex items-baseline gap-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado"
          >
            <span className="font-display text-lg text-cacau-950 sm:text-xl">Marga Muller</span>
            <span className="text-sm text-cacau-600">Painel</span>
          </Link>
          <Link
            href="/"
            className="group inline-flex items-center gap-1.5 rounded-full text-sm font-medium text-cacau-700 transition-colors hover:text-cacau-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado"
          >
            Ver o site
            <ArrowRightIcon className="size-4 transition-transform duration-200 ease-suave group-hover:translate-x-0.5" />
          </Link>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
