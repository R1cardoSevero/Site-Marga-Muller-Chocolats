/*
 * Textos e atalhos de quantidade por categoria, usados no modal de adicionar.
 * Categorias sem entrada aqui usam "unidade(s)".
 */

interface UnitInfo {
  singular: string;
  plural: string;
  question: string;
}

const UNITS: Record<string, UnitInfo> = {
  trufas: { singular: "trufa", plural: "trufas", question: "Quantas trufas?" },
  bombons: { singular: "bombom", plural: "bombons", question: "Quantos bombons?" },
};

const DEFAULT_UNIT: UnitInfo = {
  singular: "unidade",
  plural: "unidades",
  question: "Quantas unidades?",
};

export function unitInfo(category: string): UnitInfo {
  return Object.hasOwn(UNITS, category) ? UNITS[category] : DEFAULT_UNIT;
}

/** "6 trufas", "1 bombom", "2 unidades". */
export function formatUnits(category: string, quantity: number) {
  const unit = unitInfo(category);
  return `${quantity} ${quantity === 1 ? unit.singular : unit.plural}`;
}

export interface QuantityPreset {
  quantity: number;
  hint?: string;
}

/** Atalhos do modal: dúzias para trufas e bombons; poucas unidades para o resto. */
export function quantityPresets(category: string): QuantityPreset[] {
  if (Object.hasOwn(UNITS, category)) {
    return [
      { quantity: 1, hint: "unidade" },
      { quantity: 6, hint: "meia dúzia" },
      { quantity: 12, hint: "1 dúzia" },
      { quantity: 24, hint: "2 dúzias" },
    ];
  }
  return [{ quantity: 1 }, { quantity: 2 }, { quantity: 3 }, { quantity: 4 }];
}
