/**
 * Pedido pelo WhatsApp: o carrinho vira uma mensagem pronta para quem vende,
 * com cada item, a quantidade, os valores e como a pessoa quer receber.
 * Funções puras (sem navegador), usadas pelo formulário do carrinho.
 */
import { siteConfig } from "@/config/site";
import { formatPrice } from "@/lib/format";

export type DeliveryMode = "entrega" | "retirada";

export interface OrderItem {
  name: string;
  priceInCents: number;
  quantity: number;
}

export interface OrderAddress {
  cep: string;
  street: string;
  number: string;
  complement: string;
  district: string;
  city: string;
}

export interface OrderDetails {
  mode: DeliveryMode;
  /** Quem recebe (entrega) ou quem retira (retirada). */
  name: string;
  /** Só na entrega. */
  address?: OrderAddress;
  note?: string;
}

/** Tira espaços sobrando e quebras de linha de um campo de uma linha só. */
function clean(value: string | undefined) {
  return (value ?? "").replace(/\s+/g, " ").trim();
}

/** "90010000" → "90010-000". */
export function formatCep(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits.length > 5 ? `${digits.slice(0, 5)}-${digits.slice(5)}` : digits;
}

export function buildOrderMessage(items: OrderItem[], details: OrderDetails) {
  const lines = [`Olá! Quero fazer um pedido pelo site da ${siteConfig.name}:`, ""];

  let totalInCents = 0;
  for (const item of items) {
    const itemTotal = item.priceInCents * item.quantity;
    totalInCents += itemTotal;
    lines.push(
      item.quantity === 1
        ? `• 1× ${item.name} = ${formatPrice(itemTotal)}`
        : `• ${item.quantity}× ${item.name} (${formatPrice(item.priceInCents)} cada) = ${formatPrice(itemTotal)}`,
    );
  }
  lines.push("", `*Total dos produtos: ${formatPrice(totalInCents)}*`, "");

  if (details.mode === "entrega" && details.address) {
    const { street, number, complement, district, city, cep } = details.address;
    const streetLine = [clean(street), clean(number), clean(complement)].filter(Boolean).join(", ");
    lines.push("*Entrega*", `Quem recebe: ${clean(details.name)}`, `Endereço: ${streetLine}`);
    if (clean(district)) lines.push(`Bairro: ${clean(district)}`);
    if (clean(city)) lines.push(`Cidade: ${clean(city)}`);
    if (clean(cep)) lines.push(`CEP: ${formatCep(cep)}`);
  } else {
    lines.push("*Retirada em mãos*", `Quem retira: ${clean(details.name)}`);
  }

  const note = (details.note ?? "").trim();
  if (note) lines.push("", `Observação: ${note}`);

  return lines.join("\n");
}

/** Link que abre o WhatsApp com a mensagem pronta para o número (só dígitos, com DDI e DDD). */
export function whatsappUrl(phone: string, message: string) {
  return `https://wa.me/${phone.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`;
}
