"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ChatIcon } from "@/components/ui/icons";
import { type CartItem, clearCart } from "@/lib/cart-store";
import { lookupCep } from "@/lib/cep";
import { cn } from "@/lib/cn";
import { buildOrderMessage, type DeliveryMode, formatCep, whatsappUrl } from "@/lib/order-message";

/**
 * Ficha do pedido no carrinho: a pessoa escolhe entrega ou retirada, diz o nome
 * (e o endereço, na entrega: o CEP preenche rua, bairro e cidade) e o botão abre
 * o WhatsApp de quem vende com a mensagem pronta (src/lib/order-message.ts).
 * O pagamento é combinado na conversa. Nome e endereço ficam guardados no
 * navegador para a próxima compra; a observação não.
 */

interface Draft {
  mode: DeliveryMode | "";
  name: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  district: string;
  city: string;
}

const EMPTY: Draft = {
  mode: "",
  name: "",
  cep: "",
  street: "",
  number: "",
  complement: "",
  district: "",
  city: "",
};

const DRAFT_KEY = "marga-muller:pedido";

function readDraft(): Draft {
  try {
    const saved = JSON.parse(window.localStorage.getItem(DRAFT_KEY) ?? "null");
    return saved && typeof saved === "object" ? { ...EMPTY, ...saved } : EMPTY;
  } catch {
    return EMPTY;
  }
}

type CepStatus = "idle" | "buscando" | "achou" | "nao-achou" | "erro";

const CEP_MESSAGES: Record<CepStatus, string> = {
  idle: "Com o CEP, a rua, o bairro e a cidade se preenchem sozinhos.",
  buscando: "Buscando o endereço…",
  achou: "Endereço preenchido. Confira e complete o número.",
  "nao-achou": "Não achamos esse CEP. Confira os números ou preencha o endereço abaixo.",
  erro: "Não deu para buscar o CEP agora. Preencha o endereço abaixo.",
};

const fieldStyles =
  "h-12 w-full rounded-full border border-borda bg-white px-4 text-base text-cacau-950 transition-colors placeholder:text-cacau-500 hover:border-cacau-300 focus:border-cacau-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-dourado/40";
const labelStyles = "block text-sm font-medium text-cacau-800";

export function OrderForm({ items, phone }: { items: CartItem[]; phone: string }) {
  const [draft, setDraft] = useState<Draft>(readDraft);
  const [note, setNote] = useState("");
  const [cepStatus, setCepStatus] = useState<CepStatus>("idle");
  const [modeError, setModeError] = useState(false);
  // O aviso de "pedido no WhatsApp" vale para o carrinho como estava ao enviar.
  const [sent, setSent] = useState<{ url: string; signature: string } | null>(null);

  const cepRequest = useRef<AbortController | null>(null);
  const numberField = useRef<HTMLInputElement>(null);
  const firstMode = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
    } catch {
      // Sem localStorage (navegação privada): só não guarda para a próxima vez.
    }
  }, [draft]);

  useEffect(() => () => cepRequest.current?.abort(), []);

  const signature = items.map((item) => `${item.slug}:${item.quantity}:${item.priceInCents}`).join("|");
  const sentNow = sent?.signature === signature ? sent : null;

  function update(patch: Partial<Draft>) {
    setDraft((current) => ({ ...current, ...patch }));
  }

  function changeCep(value: string) {
    const cep = formatCep(value);
    update({ cep });
    cepRequest.current?.abort();
    if (cep.replace(/\D/g, "").length !== 8) {
      setCepStatus("idle");
      return;
    }
    const request = new AbortController();
    cepRequest.current = request;
    setCepStatus("buscando");
    lookupCep(cep, request.signal)
      .then((address) => {
        if (!address) {
          setCepStatus("nao-achou");
          return;
        }
        setDraft((current) => ({
          ...current,
          street: address.street || current.street,
          district: address.district || current.district,
          city: address.city || current.city,
        }));
        setCepStatus("achou");
        // Rua achada: o que falta é o número.
        if (address.street && !numberField.current?.value) numberField.current?.focus();
      })
      .catch(() => {
        if (!request.signal.aborted) setCepStatus("erro");
      });
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!draft.mode) {
      setModeError(true);
      firstMode.current?.focus();
      return;
    }
    const message = buildOrderMessage(items, {
      mode: draft.mode,
      name: draft.name,
      address: draft.mode === "entrega" ? draft : undefined,
      note,
    });
    const url = whatsappUrl(phone, message);
    // Nova aba no computador; se o navegador bloquear, abre na mesma.
    const opened = window.open(url, "_blank");
    if (opened) opened.opener = null;
    else window.location.href = url;
    setSent({ url, signature });
  }

  const delivery = draft.mode === "entrega";

  return (
    <form onSubmit={submit} className="mt-6 border-t border-dashed border-cacau-200 pt-6">
      <fieldset aria-describedby={modeError ? "pedido-modo-erro" : undefined}>
        <legend className="font-display text-lg text-cacau-950">Como você quer receber?</legend>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {(
            [
              ["entrega", "Entrega"],
              ["retirada", "Retirar em mãos"],
            ] as const
          ).map(([value, label], index) => (
            <label
              key={value}
              className="flex h-12 cursor-pointer items-center justify-center rounded-full border border-borda px-3 text-center text-sm font-medium text-cacau-800 transition duration-200 ease-suave hover:border-cacau-400 has-checked:border-cacau-900 has-checked:bg-cacau-900 has-checked:text-creme has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-dourado"
            >
              <input
                ref={index === 0 ? firstMode : undefined}
                type="radio"
                name="modo"
                value={value}
                checked={draft.mode === value}
                onChange={() => {
                  update({ mode: value });
                  setModeError(false);
                }}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
        {modeError && (
          <p id="pedido-modo-erro" className="mt-2 text-sm text-nota-fruta">
            Escolha se quer receber em casa ou retirar em mãos.
          </p>
        )}
      </fieldset>

      {draft.mode && (
        <div className="mt-5 animate-surgir space-y-4">
          <div className="space-y-2">
            <label htmlFor="pedido-nome" className={labelStyles}>
              {delivery ? "Nome de quem vai receber" : "Nome de quem vai retirar"}
            </label>
            <input
              id="pedido-nome"
              value={draft.name}
              onChange={(event) => update({ name: event.target.value })}
              autoComplete="name"
              required
              maxLength={80}
              className={fieldStyles}
            />
          </div>

          {delivery && (
            <>
              <div className="space-y-2">
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor="pedido-cep" className={labelStyles}>
                    CEP
                  </label>
                  <a
                    href="https://buscacepinter.correios.com.br/app/endereco/index.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-cacau-600 underline decoration-cacau-300 underline-offset-4 hover:text-cacau-950"
                  >
                    Não sei meu CEP
                  </a>
                </div>
                <input
                  id="pedido-cep"
                  value={draft.cep}
                  onChange={(event) => changeCep(event.target.value)}
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder="00000-000"
                  maxLength={9}
                  aria-describedby="pedido-cep-status"
                  className={fieldStyles}
                />
                <p
                  id="pedido-cep-status"
                  aria-live="polite"
                  className={cn(
                    "text-sm",
                    cepStatus === "nao-achou" || cepStatus === "erro" ? "text-nota-fruta" : "text-cacau-600",
                  )}
                >
                  {CEP_MESSAGES[cepStatus]}
                </p>
              </div>

              <div className="space-y-2">
                <label htmlFor="pedido-rua" className={labelStyles}>
                  Rua
                </label>
                <input
                  id="pedido-rua"
                  value={draft.street}
                  onChange={(event) => update({ street: event.target.value })}
                  autoComplete="address-line1"
                  required
                  maxLength={120}
                  className={fieldStyles}
                />
              </div>

              <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-3">
                <div className="space-y-2">
                  <label htmlFor="pedido-numero" className={labelStyles}>
                    Número
                  </label>
                  <input
                    id="pedido-numero"
                    ref={numberField}
                    value={draft.number}
                    onChange={(event) => update({ number: event.target.value })}
                    required
                    maxLength={12}
                    className={fieldStyles}
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="pedido-complemento" className={labelStyles}>
                    Complemento <span className="font-normal text-cacau-600">(opcional)</span>
                  </label>
                  <input
                    id="pedido-complemento"
                    value={draft.complement}
                    onChange={(event) => update({ complement: event.target.value })}
                    autoComplete="address-line2"
                    placeholder="Apto, bloco, casa"
                    maxLength={60}
                    className={fieldStyles}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="pedido-bairro" className={labelStyles}>
                  Bairro
                </label>
                <input
                  id="pedido-bairro"
                  value={draft.district}
                  onChange={(event) => update({ district: event.target.value })}
                  autoComplete="address-level3"
                  required
                  maxLength={80}
                  className={fieldStyles}
                />
              </div>

              <div className="space-y-2">
                <label htmlFor="pedido-cidade" className={labelStyles}>
                  Cidade
                </label>
                <input
                  id="pedido-cidade"
                  value={draft.city}
                  onChange={(event) => update({ city: event.target.value })}
                  autoComplete="address-level2"
                  required
                  maxLength={80}
                  className={fieldStyles}
                />
              </div>
            </>
          )}

          <div className="space-y-2">
            <label htmlFor="pedido-observacao" className={labelStyles}>
              Observação <span className="font-normal text-cacau-600">(opcional)</span>
            </label>
            <textarea
              id="pedido-observacao"
              value={note}
              onChange={(event) => setNote(event.target.value)}
              rows={3}
              maxLength={300}
              placeholder="Ex.: é para presente, melhor horário"
              className="w-full resize-none rounded-3xl border border-borda bg-white px-4 py-3 text-base text-cacau-950 transition-colors placeholder:text-cacau-500 hover:border-cacau-300 focus:border-cacau-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-dourado/40"
            />
          </div>
        </div>
      )}

      {sentNow && (
        <div role="status" className="mt-6 animate-surgir rounded-2xl bg-cacau-50 p-4 text-sm text-cacau-800">
          <p className="font-medium text-cacau-950">Seu pedido está no WhatsApp.</p>
          <p className="mt-1">É só enviar a mensagem por lá.</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2">
            <a
              href={sentNow.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-cacau-950 underline decoration-dourado underline-offset-4"
            >
              Abrir de novo
            </a>
            <button
              type="button"
              onClick={() => clearCart()}
              className="font-medium text-cacau-950 underline decoration-dourado underline-offset-4"
            >
              Já enviei, esvaziar o carrinho
            </button>
          </div>
        </div>
      )}

      <Button type="submit" size="lg" className="mt-6 w-full">
        <ChatIcon className="size-5" />
        Enviar pedido pelo WhatsApp
      </Button>
      <p className="mt-3 text-center text-sm text-cacau-600">
        Abre o WhatsApp com o pedido já escrito. Entrega, horário e pagamento vocês combinam
        por lá.
      </p>
    </form>
  );
}
