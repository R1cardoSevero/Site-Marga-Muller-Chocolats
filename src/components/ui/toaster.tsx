"use client";

import Link from "next/link";
import { cn } from "@/lib/cn";
import { dismissToast, useToast } from "@/lib/toast-store";

/** Mostra os avisos de showToast(). Fica uma vez no layout. */
export function Toaster() {
  const toast = useToast();

  return (
    <div
      role="status"
      data-toaster
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center p-4 sm:justify-end sm:p-6"
    >
      {toast && (
        <div
          key={toast.id}
          className={cn(
            "pointer-events-auto flex w-full max-w-sm items-center gap-3 rounded-2xl bg-cacau-950 py-3 pl-3 pr-4 text-creme shadow-2xl shadow-cacau-950/30",
            toast.leaving ? "animate-toast-sai" : "animate-toast-entra",
          )}
        >
          <span
            aria-hidden
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-dourado text-cacau-950"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.4} className="size-5">
              <path
                d="M5 12.5l4.5 4.5L19 7.5"
                pathLength={1}
                strokeLinecap="round"
                strokeLinejoin="round"
                className="animate-desenhar [stroke-dasharray:1]"
              />
            </svg>
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-medium">{toast.title}</p>
            {toast.description && (
              <p className="truncate text-sm text-cacau-300">{toast.description}</p>
            )}
          </div>
          {toast.action && (
            <Link
              href={toast.action.href}
              onClick={dismissToast}
              className="shrink-0 rounded-full px-2 py-1 text-sm font-medium text-dourado transition-colors hover:text-creme"
            >
              {toast.action.label}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
