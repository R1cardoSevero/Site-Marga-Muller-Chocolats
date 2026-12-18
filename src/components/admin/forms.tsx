"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import {
  entrar,
  removerAgenda,
  salvarAgenda,
  salvarSecao,
  type FormState,
} from "@/app/admin/actions";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/cn";

/*
 * Formulários do painel (/admin). As ações rodam no servidor (app/admin/actions.ts);
 * aqui ficam o estado de "salvando..." e as mensagens de resultado.
 */

const IDLE: FormState = { status: "idle", message: "" };

export const fieldStyles =
  "w-full rounded-full border border-borda bg-white px-4 text-base text-cacau-950 transition-colors placeholder:text-cacau-500 hover:border-cacau-300 focus:border-cacau-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-dourado/40 sm:text-sm";

const labelStyles = "block text-sm font-medium text-cacau-800";

/** Botão de enviar que mostra "salvando" enquanto o servidor trabalha. */
export function SubmitButton({
  children,
  pendingLabel,
  variant = "primary",
  size = "md",
  className,
  formAction,
}: {
  children: React.ReactNode;
  pendingLabel: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md";
  className?: string;
  formAction?: (formData: FormData) => void | Promise<void>;
}) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      formAction={formAction}
      disabled={pending}
      aria-disabled={pending}
      className={buttonStyles({ variant, size, className: cn("disabled:cursor-wait", className) })}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}

function FormMessage({ state }: { state: FormState }) {
  return (
    <p
      role={state.status === "erro" ? "alert" : "status"}
      className={cn(
        "text-sm",
        state.status === "erro"
          ? "rounded-2xl border border-cacau-300 bg-cacau-50 px-4 py-3 font-medium text-cacau-950"
          : "text-cacau-700",
        state.status === "idle" && "sr-only",
      )}
    >
      {state.message}
    </p>
  );
}

/* ── Login ──────────────────────────────────────────────────────────────── */

export function LoginForm() {
  const [state, action] = useActionState(entrar, IDLE);

  return (
    <form action={action} className="space-y-5">
      <div className="space-y-2">
        <label htmlFor="email" className={labelStyles}>
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          className={cn(fieldStyles, "h-12")}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="senha" className={labelStyles}>
          Senha
        </label>
        <input
          id="senha"
          name="senha"
          type="password"
          autoComplete="current-password"
          required
          className={cn(fieldStyles, "h-12")}
        />
      </div>
      <FormMessage state={state} />
      <SubmitButton pendingLabel="Entrando…" className="h-12 w-full">
        Entrar
      </SubmitButton>
    </form>
  );
}

/* ── Agenda ─────────────────────────────────────────────────────────────── */

export function AgendaForm({
  slug,
  start,
  end,
  hasSchedule,
  suggestion,
}: {
  slug: string;
  start: string;
  end: string;
  hasSchedule: boolean;
  /** Ex.: "1 de dez. a 25 de dez.", mostrado quando ainda não há agenda. */
  suggestion?: string;
}) {
  const [state, action] = useActionState(salvarAgenda.bind(null, slug), IDLE);

  return (
    <form action={action} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <label htmlFor="inicio" className={labelStyles}>
            Primeiro dia
          </label>
          <input
            id="inicio"
            name="inicio"
            type="date"
            required
            defaultValue={start}
            className={cn(fieldStyles, "h-11 tabular-nums")}
          />
        </div>
        <div className="space-y-2">
          <label htmlFor="fim" className={labelStyles}>
            Último dia
          </label>
          <input
            id="fim"
            name="fim"
            type="date"
            required
            defaultValue={end}
            className={cn(fieldStyles, "h-11 tabular-nums")}
          />
        </div>
      </div>
      {!hasSchedule && suggestion && (
        <p className="text-sm text-cacau-600">Sugestão já preenchida: {suggestion}. Ajuste se quiser.</p>
      )}
      <FormMessage state={state} />
      <div className="flex flex-wrap gap-3">
        <SubmitButton pendingLabel="Salvando…">{hasSchedule ? "Salvar agenda" : "Agendar"}</SubmitButton>
        {hasSchedule && (
          <SubmitButton
            variant="ghost"
            pendingLabel="Removendo…"
            formAction={removerAgenda.bind(null, slug)}
          >
            Remover agenda
          </SubmitButton>
        )}
      </div>
    </form>
  );
}

/* ── Seção especial ─────────────────────────────────────────────────────── */

export interface PickableProduct {
  id: number;
  name: string;
  category: string;
  available: boolean;
}

export function SectionForm({
  slug,
  title,
  description,
  defaultTitle,
  defaultDescription,
  products,
  selected,
}: {
  slug: string;
  title: string;
  description: string;
  defaultTitle: string;
  defaultDescription: string;
  products: PickableProduct[];
  selected: number[];
}) {
  const [state, action] = useActionState(salvarSecao.bind(null, slug), IDLE);
  const [chosen, setChosen] = useState(() => new Set(selected));

  const groups = products.reduce<Map<string, PickableProduct[]>>((map, product) => {
    map.set(product.category, [...(map.get(product.category) ?? []), product]);
    return map;
  }, new Map());

  function toggle(id: number) {
    setChosen((current) => {
      const nextSet = new Set(current);
      if (nextSet.has(id)) nextSet.delete(id);
      else nextSet.add(id);
      return nextSet;
    });
  }

  return (
    <form action={action} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="titulo" className={labelStyles}>
          Título
        </label>
        <input
          id="titulo"
          name="titulo"
          type="text"
          maxLength={80}
          defaultValue={title}
          placeholder={defaultTitle}
          className={cn(fieldStyles, "h-11")}
        />
      </div>
      <div className="space-y-2">
        <label htmlFor="texto" className={labelStyles}>
          Texto
        </label>
        <textarea
          id="texto"
          name="texto"
          rows={3}
          maxLength={280}
          defaultValue={description}
          placeholder={defaultDescription}
          className={cn(fieldStyles, "rounded-2xl py-3 leading-relaxed")}
        />
        <p className="text-sm text-cacau-600">Em branco, o site usa o texto padrão que aparece no campo.</p>
      </div>

      <fieldset>
        <legend className={labelStyles}>
          Produtos da seção{" "}
          <span className="font-normal tabular-nums text-cacau-600">
            ({chosen.size === 1 ? "1 escolhido" : `${chosen.size} escolhidos`})
          </span>
        </legend>
        <div className="mt-3 space-y-5">
          {[...groups].map(([category, items]) => (
            <div key={category}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cacau-500">{category}</p>
              <ul className="mt-2 grid gap-2 sm:grid-cols-2">
                {items.map((product) => {
                  const checked = chosen.has(product.id);
                  return (
                    <li key={product.id}>
                      <label
                        className={cn(
                          "flex min-h-11 cursor-pointer items-center gap-3 rounded-2xl border px-4 py-2.5 text-sm transition-colors duration-200",
                          checked
                            ? "border-cacau-900 bg-cacau-50 text-cacau-950"
                            : "border-borda bg-white text-cacau-800 hover:border-cacau-300",
                        )}
                      >
                        <input
                          type="checkbox"
                          name="produtos"
                          value={product.id}
                          checked={checked}
                          onChange={() => toggle(product.id)}
                          className="size-5 shrink-0 rounded-md"
                        />
                        <span className="min-w-0 flex-1">
                          {product.name}
                          {!product.available && (
                            <span className="block text-xs text-cacau-500">
                              Indisponível: não aparece no site
                            </span>
                          )}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </fieldset>

      <FormMessage state={state} />
      <SubmitButton pendingLabel="Salvando…">Salvar seção</SubmitButton>
    </form>
  );
}
