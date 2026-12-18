"use client";

import { useEffect, useState } from "react";
import { NavLink } from "@/components/layout/nav-link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  const bar =
    "absolute left-0 h-0.5 w-full rounded-full bg-current transition duration-300 ease-suave";

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        className="flex size-11 items-center justify-center rounded-full text-cacau-900 transition-colors hover:bg-cacau-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-dourado"
      >
        {/* Três linhas que viram um X */}
        <span aria-hidden className="relative block h-3.5 w-5">
          <span className={cn(bar, "top-0", open && "translate-y-1.5 rotate-45")} />
          <span className={cn(bar, "top-1.5", open && "scale-x-0 opacity-0")} />
          <span className={cn(bar, "top-3", open && "-translate-y-1.5 -rotate-45")} />
        </span>
      </button>

      <nav
        id="menu-mobile"
        inert={!open}
        className={cn(
          "absolute inset-x-0 top-full border-b border-borda bg-creme shadow-lg transition-[opacity,translate,visibility] duration-300 ease-suave",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <ul className="flex flex-col px-4 py-3">
          {siteConfig.nav.map((item, index) => (
            <li
              key={item.href}
              className={cn(
                "transition duration-300 ease-suave",
                open ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0",
              )}
              style={{ transitionDelay: open ? `${60 + index * 50}ms` : "0ms" }}
            >
              <NavLink
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-3 text-cacau-700 hover:bg-cacau-100 aria-[current=page]:bg-cacau-100 aria-[current=page]:font-semibold aria-[current=page]:text-cacau-950"
                activeClassName=""
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
