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
      <span className="mt-1 text-xs font-medium uppercase tracking-[0.3em] text-cacau-600">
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
      data-acumula="teto"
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
                  className="rounded-sm text-sm text-cacau-600 underline decoration-transparent decoration-2 underline-offset-[0.6rem] transition-colors hover:text-cacau-950 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dourado aria-[current=page]:text-cacau-950 aria-[current=page]:decoration-dourado"
                  activeClassName=""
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
