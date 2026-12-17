import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

/** Chaves editáveis: comidas e vinhos compartilhados; bebidas por casa. */
export const DRINK_SLUGS = ["fullanopraia", "golfinhobar", "lovinaseixas", "lovinapontadecampina"] as const;
/** Casas com carta de vinhos própria (não compartilhada). */
export const OWN_WINES = ["lovinapontadecampina"] as const;
export const wineKey = (slug: string) => ((OWN_WINES as readonly string[]).includes(slug) ? `wines:${slug}` : "wines");
const KEYS = ["foods", "wines", ...OWN_WINES.map((s) => `wines:${s}`), ...DRINK_SLUGS.map((s) => `drinks:${s}`)];

async function passwordOk(input: string) {
  const expected = process.env["ADMIN_PASSWORD"];
  if (!expected) return false;
  const h = async (x: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(x)));
  const [a, b] = await Promise.all([h(input), h(expected)]);
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a[i]! ^ b[i]!;
  return d === 0;
}

/** Retorna o que foi salvo no painel (ou null = usar o cardápio padrão). */
/** Valores vêm como texto JSON; use parseDoc. */
export const parseDoc = <T,>(s: string | null): T | null => (s ? (JSON.parse(s) as T) : null);

export const getMenuDocs = createServerFn({ method: "GET" })
  .inputValidator((d: { slug: string }) => z.object({ slug: z.string().max(60) }).parse(d))
  .handler(async ({ data }) => {
    const empty = { foods: null as string | null, wines: null as string | null, drinks: null as string | null };
    try {
      const { readAllTabs } = await import("./sheets.server");
      const { rowsToSections, rowsToWines } = await import("./sheet-format");
      const { foods } = await import("@/data/menu/foods");
      const { drinksFullano } = await import("@/data/menu/drinks-fullano");
      const tabs = await readAllTabs();
      const has = (k: string) => (tabs[k]?.length ?? 0) > 1;
      const dk = `drinks:${data.slug}`;
      return {
        foods: has("foods") ? JSON.stringify(rowsToSections(tabs["foods"]!, foods)) : null,
        wines: has(wineKey(data.slug)) ? JSON.stringify(rowsToWines(tabs[wineKey(data.slug)]!)) : null,
        drinks: has(dk) ? JSON.stringify(rowsToSections(tabs[dk]!, drinksFullano)) : null,
      };
    } catch (e) { console.error(e); return empty; }
  });

export const adminLogin = createServerFn({ method: "POST" })
  .inputValidator((d: { password: string }) => z.object({ password: z.string().max(200) }).parse(d))
  .handler(async ({ data }) => ({ ok: await passwordOk(data.password) }));

export const adminSave = createServerFn({ method: "POST" })
  .inputValidator((d: { password: string; key: string; data: unknown }) =>
    z.object({ password: z.string().max(200), key: z.string().refine((k) => KEYS.includes(k)), data: z.array(z.any()).max(100) }).parse(d))
  .handler(async ({ data }) => {
    if (!(await passwordOk(data.password))) throw new Error("Senha incorreta");
    const { writeTab } = await import("./sheets.server");
    const { sectionsToRows, winesToRows } = await import("./sheet-format");
    const rows = data.key.startsWith("wines") ? winesToRows(data.data as never) : sectionsToRows(data.data as never);
    await writeTab(data.key, rows);
    return { ok: true };
  });

export const adminUpload = createServerFn({ method: "POST" })
  .inputValidator((d: { password: string; base64: string }) =>
    z.object({ password: z.string().max(200), base64: z.string().max(2_800_000) }).parse(d))
  .handler(async ({ data }) => {
    if (!(await passwordOk(data.password))) throw new Error("Senha incorreta");
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const bytes = Uint8Array.from(atob(data.base64), (c) => c.charCodeAt(0));
    const name = `${crypto.randomUUID()}.webp`;
    const { error } = await supabaseAdmin.storage.from("dishes").upload(name, bytes, { contentType: "image/webp" });
    if (error) throw new Error(error.message);
    return { url: `/api/public/img/${name}` };
  });
