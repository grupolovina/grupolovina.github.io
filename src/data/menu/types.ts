export type Lang = "pt" | "en" | "es" | "fr";
export const LANGS: Lang[] = ["pt", "en", "es", "fr"];
export type Opt = { l: string; p?: number | undefined };
export type Item = {
  n: string;
  q?: string;
  d?: string | undefined;
  p?: number | undefined;
  people?: number;
  choose?: string;
  opts?: Opt[];
  /** dose / garrafa — null = não vendido nesse formato */
  dg?: [number | null, number | null];
  /** preços por base (drinks) */
  b?: number[];
  /** foto enviada pelo painel (substitui a ilustrativa) */
  img?: string;
  /** Marca exibida junto ao item, sem preço próprio. */
  brand?: string;
};
export type Section = { t: string; intro?: string; items: Item[]; note?: Opt; extrasTitle?: string; extras?: Opt[]; bases?: string[] };
export const brl = (v: number) => `R$ ${v.toLocaleString("pt-BR")}`;
