/*
 * Datas comemorativas: nome, enfeites, bichinhos e textos padrão de cada uma.
 *
 * O painel (/admin) liga uma data por vez, à mão ou por agendamento (tabelas
 * seasons e store_settings, lidas por src/lib/seasons.ts). As cores de cada data
 * ficam em globals.css ([data-season="natal"] { --temporada-1: ... }).
 *
 * Os textos não prometem produtos: quem decide o que aparece na seção especial é
 * a Marga, escolhendo os produtos no painel.
 */

export const SEASON_SLUGS = [
  "pascoa",
  "dia-das-maes",
  "dia-dos-namorados",
  "dia-do-chocolate",
  "dia-dos-pais",
  "dia-das-criancas",
  "natal",
] as const;

export type SeasonSlug = (typeof SEASON_SLUGS)[number];

/** Enfeites desenhados em src/components/season/ornament.tsx. */
export type OrnamentName =
  | "azevinho"
  | "balao"
  | "bola"
  | "brilho"
  | "coelho"
  | "confete"
  | "coracao"
  | "estrela"
  | "floco"
  | "flor"
  | "folha"
  | "gota"
  | "gravata"
  | "laco"
  | "ovo";

/**
 * Guirlanda no topo da página inicial e da seção especial:
 * - festao: um cordão em ondas com enfeites pendurados;
 * - calda: calda de chocolate escorrendo (Dia do Chocolate);
 * - confete: confetes espalhados, sem cordão.
 */
export type Garland =
  | { style: "festao"; hang: OrnamentName[]; peak?: OrnamentName }
  | { style: "calda" }
  | { style: "confete" };

/**
 * Bichinhos animados da data (src/components/season/characters):
 * - flyer: atravessa o topo da página inicial de tempos em tempos;
 * - mascot: fica ao lado das trufas no topo da página inicial;
 * - particles: o que cai (ou sobe) pelo site inteiro enquanto a data está no ar.
 */
export type FlyerName = "treno" | "coelho" | "beija-flor" | "passarinhos" | "aviao" | "baloes" | "trufinhas";
export type MascotName =
  | "boneco-de-neve"
  | "pintinho"
  | "buque"
  | "ursinho-coracao"
  | "ursos"
  | "dinossauro"
  | "trufa-confeiteira";
export type ParticleName = "neve" | "petalas" | "coracoes" | "estrelas" | "confete" | "granulado";

/** Dia e mês (mês de 1 a 12). */
type MonthDay = { month: number; day: number };

export interface SeasonDefinition {
  slug: SeasonSlug;
  name: string;
  /** Quando costuma ser (mostrado no painel). */
  when: string;
  /** Enfeite da faixa do alto e do painel, na cor que aparece sobre a faixa escura. */
  icon: OrnamentName;
  /** Enfeites que flutuam no topo da página inicial e no canto da seção especial. */
  ornaments: OrnamentName[];
  garland: Garland;
  scene: { flyer: FlyerName; mascot: MascotName; particles: ParticleName };
  /** Frase da faixa no alto de todas as páginas. */
  bar: string;
  hero: { title: string; text: string; cta: string };
  /** Textos padrão da seção especial (o painel pode trocar). */
  section: { title: string; description: string };
  /** Período sugerido no painel para o ano dado. */
  suggest: (year: number) => { start: MonthDay; end: MonthDay };
}

const fixed =
  (start: MonthDay, end: MonthDay): SeasonDefinition["suggest"] =>
  () => ({ start, end });

/** Domingo de Páscoa (algoritmo de Meeus/Jones/Butcher, calendário gregoriano). */
export function easterSunday(year: number): MonthDay {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
}

/** Segundo domingo do mês (Dia das Mães em maio, Dia dos Pais em agosto). */
export function secondSunday(year: number, month: number): MonthDay {
  const weekday = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  return { month, day: 1 + ((7 - weekday) % 7) + 7 };
}

/** Soma dias a um dia/mês (pode virar o mês). */
function addDays(year: number, date: MonthDay, days: number): MonthDay {
  const value = new Date(Date.UTC(year, date.month - 1, date.day + days));
  return { month: value.getUTCMonth() + 1, day: value.getUTCDate() };
}

export const SEASONS: SeasonDefinition[] = [
  {
    slug: "pascoa",
    name: "Páscoa",
    when: "março ou abril (muda todo ano)",
    icon: "ovo",
    ornaments: ["ovo", "coelho", "flor", "ovo", "brilho"],
    garland: { style: "festao", hang: ["ovo"], peak: "flor" },
    scene: { flyer: "coelho", mascot: "pintinho", particles: "petalas" },
    bar: "A Páscoa chegou no ateliê da Marga",
    hero: {
      title: "Uma Páscoa feita à mão pela Marga.",
      text: "Chocolates para a Páscoa, feitos em pequenas fornadas. Você recebe em casa ou retira com a gente.",
      cta: "Ver o especial de Páscoa",
    },
    section: {
      title: "Especial de Páscoa",
      description: "Chocolates feitos à mão pela Marga para adoçar a Páscoa e presentear quem você gosta.",
    },
    suggest: (year) => {
      const easter = easterSunday(year);
      return { start: addDays(year, easter, -14), end: easter };
    },
  },
  {
    slug: "dia-das-maes",
    name: "Dia das Mães",
    when: "segundo domingo de maio",
    icon: "flor",
    ornaments: ["flor", "coracao", "laco", "folha", "flor"],
    garland: { style: "festao", hang: ["flor", "coracao"], peak: "folha" },
    scene: { flyer: "beija-flor", mascot: "buque", particles: "petalas" },
    bar: "Dia das Mães: presente feito à mão",
    hero: {
      title: "Para a mãe, feito à mão pela Marga.",
      text: "Chocolates para o Dia das Mães, feitos em pequenas fornadas. Você recebe em casa ou retira com a gente.",
      cta: "Ver presentes para a mãe",
    },
    section: {
      title: "Para a sua mãe",
      description: "Chocolates feitos à mão para dizer obrigado a quem sempre cuidou de você.",
    },
    suggest: (year) => {
      const day = secondSunday(year, 5);
      return { start: addDays(year, day, -14), end: day };
    },
  },
  {
    slug: "dia-dos-namorados",
    name: "Dia dos Namorados",
    when: "12 de junho",
    icon: "coracao",
    ornaments: ["coracao", "coracao", "laco", "brilho", "coracao"],
    garland: { style: "festao", hang: ["coracao"] },
    scene: { flyer: "passarinhos", mascot: "ursinho-coracao", particles: "coracoes" },
    bar: "Dia dos Namorados: docinhos para o amor",
    hero: {
      title: "Docinhos para quem você ama.",
      text: "Chocolates para o Dia dos Namorados, feitos em pequenas fornadas. Você recebe em casa ou retira com a gente.",
      cta: "Ver os docinhos do amor",
    },
    section: {
      title: "Docinhos para o amor",
      description: "Trufas e caixas para presentear no Dia dos Namorados, feitas à mão pela Marga.",
    },
    suggest: fixed({ month: 6, day: 1 }, { month: 6, day: 12 }),
  },
  {
    slug: "dia-do-chocolate",
    name: "Dia do Chocolate",
    when: "7 de julho",
    icon: "gota",
    ornaments: ["gota", "brilho", "gota", "brilho", "gota"],
    garland: { style: "calda" },
    scene: { flyer: "trufinhas", mascot: "trufa-confeiteira", particles: "granulado" },
    bar: "7 de julho é Dia do Chocolate",
    hero: {
      title: "Dia do Chocolate no ateliê da Marga.",
      text: "Uma data inteira para o chocolate, e a Marga comemora fazendo o que mais gosta. Você recebe em casa ou retira com a gente.",
      cta: "Ver as escolhas do dia",
    },
    section: {
      title: "Dia do Chocolate",
      description: "Para comemorar a data, a Marga separou os chocolates que não podem faltar.",
    },
    suggest: fixed({ month: 7, day: 1 }, { month: 7, day: 7 }),
  },
  {
    slug: "dia-dos-pais",
    name: "Dia dos Pais",
    when: "segundo domingo de agosto",
    icon: "gravata",
    ornaments: ["gravata", "estrela", "brilho", "gravata", "estrela"],
    garland: { style: "festao", hang: ["gravata"], peak: "estrela" },
    scene: { flyer: "aviao", mascot: "ursos", particles: "estrelas" },
    bar: "Dia dos Pais: presente feito à mão",
    hero: {
      title: "Para o pai, feito à mão pela Marga.",
      text: "Chocolates para o Dia dos Pais, feitos em pequenas fornadas. Você recebe em casa ou retira com a gente.",
      cta: "Ver presentes para o pai",
    },
    section: {
      title: "Para o pai",
      description: "Chocolates feitos à mão pela Marga para presentear o seu pai.",
    },
    suggest: (year) => {
      const day = secondSunday(year, 8);
      return { start: addDays(year, day, -14), end: day };
    },
  },
  {
    slug: "dia-das-criancas",
    name: "Dia das Crianças",
    when: "12 de outubro",
    icon: "balao",
    ornaments: ["balao", "confete", "estrela", "balao", "confete"],
    garland: { style: "confete" },
    scene: { flyer: "baloes", mascot: "dinossauro", particles: "confete" },
    bar: "Dia das Crianças: doce para os pequenos",
    hero: {
      title: "Um Dia das Crianças mais doce.",
      text: "Chocolates para alegrar os pequenos, feitos em pequenas fornadas. Você recebe em casa ou retira com a gente.",
      cta: "Ver a seleção infantil",
    },
    section: {
      title: "Para os pequenos",
      description: "A seleção da Marga para alegrar o Dia das Crianças.",
    },
    suggest: fixed({ month: 10, day: 1 }, { month: 10, day: 12 }),
  },
  {
    slug: "natal",
    name: "Natal",
    when: "25 de dezembro",
    icon: "estrela",
    ornaments: ["azevinho", "bola", "floco", "estrela", "bola"],
    garland: { style: "festao", hang: ["bola"], peak: "azevinho" },
    scene: { flyer: "treno", mascot: "boneco-de-neve", particles: "neve" },
    bar: "O Natal chegou no ateliê da Marga",
    hero: {
      title: "Um Natal feito à mão pela Marga.",
      text: "Chocolates para a ceia, a troca de presentes e as lembrancinhas de fim de ano, em pequenas fornadas. Você recebe em casa ou retira com a gente.",
      cta: "Ver o especial de Natal",
    },
    section: {
      title: "Especial de Natal",
      description: "Chocolates feitos à mão pela Marga para a ceia, o amigo secreto e as lembrancinhas de fim de ano.",
    },
    suggest: fixed({ month: 12, day: 1 }, { month: 12, day: 25 }),
  },
];

const BY_SLUG = new Map(SEASONS.map((season) => [season.slug, season]));

export function isSeasonSlug(value: unknown): value is SeasonSlug {
  return typeof value === "string" && BY_SLUG.has(value as SeasonSlug);
}

export function getSeasonDefinition(slug: SeasonSlug): SeasonDefinition {
  return BY_SLUG.get(slug)!;
}
