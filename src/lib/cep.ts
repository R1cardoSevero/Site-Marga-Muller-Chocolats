/**
 * Endereço a partir do CEP, pelo ViaCEP (viacep.com.br: gratuito, sem chave,
 * chamado direto do navegador). Só ajuda a preencher: a pessoa pode corrigir
 * tudo e, se a busca falhar, digita o endereço.
 */
export interface CepAddress {
  street: string;
  district: string;
  /** "Porto Alegre/RS". */
  city: string;
}

/**
 * `null` quando o CEP não existe; lança erro quando não deu para consultar
 * (sem internet, serviço fora do ar).
 */
export async function lookupCep(cep: string, signal?: AbortSignal): Promise<CepAddress | null> {
  const digits = cep.replace(/\D/g, "");
  if (digits.length !== 8) return null;

  const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`, { signal });
  if (response.status === 400) return null;
  if (!response.ok) throw new Error(`ViaCEP respondeu ${response.status}`);

  const data: {
    erro?: boolean | string;
    logradouro?: string;
    bairro?: string;
    localidade?: string;
    uf?: string;
  } = await response.json();
  if (data.erro) return null;

  return {
    street: data.logradouro ?? "",
    district: data.bairro ?? "",
    city: [data.localidade, data.uf].filter(Boolean).join("/"),
  };
}
