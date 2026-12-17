import type { Item, Section } from "@/data/menu/types";
import type { Wine, WineSection } from "@/data/menu/wines";

/** Conversão cardápio <-> linhas da planilha do Google. */
export const ITEM_HEADER = ["Categoria", "Nome", "Tamanho", "Descrição", "Preço", "Pessoas", "Escolha", "Opções (nome = preço; ...)", "Dose", "Garrafa", "Preços por base (; )", "Foto (link)", "Marca"];
export const WINE_HEADER = ["Categoria", "Nome", "Origem", "Bandeira", "Harmoniza com", "Preço", "Foto (link)"];

type Cell = string | number;
const num = (s: unknown): number | undefined => {
  const t = String(s ?? "").replace(/R\$\s?/i, "").trim();
  if (!t) return undefined;
  const n = Number(t.includes(",") ? t.replace(/\./g, "").replace(",", ".") : t);
  return Number.isFinite(n) ? n : undefined;
};
const str = (s: unknown) => String(s ?? "").trim();

export function sectionsToRows(sections: Section[]): Cell[][] {
  const rows: Cell[][] = [ITEM_HEADER];
  for (const s of sections) for (const i of s.items) rows.push([
    s.t, i.n, i.q ?? "", i.d ?? "", i.p ?? "", i.people ?? "", i.choose ?? "",
    (i.opts ?? []).map((o) => (o.p !== undefined ? `${o.l} = ${o.p}` : o.l)).join("; "),
    i.dg?.[0] ?? "", i.dg?.[1] ?? "", (i.b ?? []).join("; "), i.img ?? "", i.brand ?? "",
  ]);
  return rows;
}

/** Detalhes de categoria (bases, adicionais, notas) vêm do cardápio padrão pelo nome. */
export function rowsToSections(rows: unknown[][], defaults: Section[]): Section[] {
  const out: Section[] = [];
  for (const r of rows.slice(1)) {
    const [cat, n, q, d, p, people, choose, opts, dose, garrafa, b, img, brand] = r.map(str);
    if (!cat || !n) continue;
    let s = out.find((x) => x.t === cat);
    if (!s) {
      const base = defaults.find((x) => x.t === cat);
      s = { ...(base ?? { t: cat }), t: cat, items: [] };
      out.push(s);
    }
    const it: Item = { n };
    if (q) it.q = q;
    if (d) it.d = d;
    const price = num(p); if (price !== undefined) it.p = price;
    const pp = num(people); if (pp !== undefined) it.people = pp;
    if (choose) it.choose = choose;
    if (opts) it.opts = opts.split(";").map((x) => x.trim()).filter(Boolean).map((x) => {
      const m = x.match(/^(.*?)\s*=\s*([\d.,]+)$/);
      return m ? { l: m[1]!, p: num(m[2]) } : { l: x };
    });
    const dz = num(dose), gf = num(garrafa);
    if (dz !== undefined || gf !== undefined) it.dg = [dz ?? null, gf ?? null];
    if (b) it.b = b.split(";").map((x) => num(x) ?? 0);
    if (img) it.img = img;
    if (brand) it.brand = brand;
    s.items.push(it);
  }
  return out;
}

export function winesToRows(sections: WineSection[]): Cell[][] {
  const rows: Cell[][] = [WINE_HEADER];
  for (const s of sections) for (const w of s.wines) rows.push([s.t, w.n, w.o, w.f, w.h, w.p, w.img ?? ""]);
  return rows;
}

export function rowsToWines(rows: unknown[][]): WineSection[] {
  const out: WineSection[] = [];
  for (const r of rows.slice(1)) {
    const [cat, n, o, f, h, p, img] = r.map(str);
    if (!cat || !n) continue;
    let s = out.find((x) => x.t === cat);
    if (!s) { s = { t: cat, wines: [] }; out.push(s); }
    const w: Wine = { n, o: o ?? "", f: f ?? "", h: h ?? "", p: num(p) ?? 0 };
    if (img) w.img = img;
    s.wines.push(w);
  }
  return out;
}
