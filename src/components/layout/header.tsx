import Link from "next/link";
import { CartLink } from "@/components/cart/cart-link";
import { MobileNav } from "@/components/layout/mobile-nav";
import { NavLink } from "@/components/layout/nav-link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <Link href="/" className="flex flex-col leading-none" aria-label={`${siteConfig.name} — início`}>
      <span className="font-display text-xl text-cacau-950 sm:text-2xl">Marga Muller</span>
      <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.35em] text-dourado">
        Chocolats
      </span>
    </Link>
  );
}

export function Header() {
  return (
    // id="topo" + tabIndex -1: a flecha "voltar ao topo" (BackToTop) põe o foco aqui.
    <header
      id="topo"
      tabIndex={-1}
      className="cabecalho-rolagem sticky top-0 z-40 border-b border-borda bg-creme/90 outline-none backdrop-blur"
    >
      <Container className="relative flex h-16 items-center justify-between gap-6 sm:h-20">
        <Logo />

        <nav aria-label="Principal" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {siteConfig.nav.map((item) => (
              <li key={item.href}>
                <NavLink
                  href={item.href}
                  className="text-sm text-cacau-600 transition-colors hover:text-cacau-950"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1">
          <CartLink />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
