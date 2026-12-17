/** Leitura/escrita da planilha "Cardápios Grupo Lovina" no Google Sheets (fonte dos cardápios). */
export const SHEET_ID = "1pwYf36Uo2pNfSlVKAwV9HxSZNTSrWzcqxBoK1DWP2UI";
const G = "https://connector-gateway.lovable.dev/google_sheets/v4";

export const TAB_FOR: Record<string, string> = {
  foods: "Comidas",
  wines: "Vinhos",
  "wines:lovinapontadecampina": "Vinhos Lovina Ponta de Campina",
  "drinks:fullanopraia": "Bebidas Fullano Praia",
  "drinks:golfinhobar": "Bebidas Golfinho Bar",
  "drinks:lovinaseixas": "Bebidas Lovina Seixas",
  "drinks:lovinapontadecampina": "Bebidas Lovina Ponta de Campina",
};

function headers() {
  const a = process.env["LOVABLE_API_KEY"], b = process.env["GOOGLE_SHEETS_API_KEY"];
  if (!a || !b) throw new Error("Google Sheets não configurado");
  return { Authorization: `Bearer ${a}`, "X-Connection-Api-Key": b, "Content-Type": "application/json" };
}

// cache curto para não estourar a cota do Google (60 leituras/min)
const TTL = 30_000;
let cache: { at: number; tabs: Record<string, unknown[][]> } | null = null;

export async function readAllTabs(): Promise<Record<string, unknown[][]>> {
  if (cache && Date.now() - cache.at < TTL) return cache.tabs;
  const q = Object.values(TAB_FOR).map((t) => `ranges=${encodeURIComponent(`'${t}'!A1:L500`)}`).join("&");
  const r = await fetch(`${G}/spreadsheets/${SHEET_ID}/values:batchGet?${q}`, { headers: headers() });
  if (!r.ok) throw new Error(`Planilha [${r.status}]: ${await r.text()}`);
  const j = (await r.json()) as { valueRanges?: { values?: unknown[][] }[] };
  const tabs: Record<string, unknown[][]> = {};
  Object.keys(TAB_FOR).forEach((k, i) => { tabs[k] = j.valueRanges?.[i]?.values ?? []; });
  cache = { at: Date.now(), tabs };
  return tabs;
}

export async function writeTab(key: string, rows: (string | number)[][]) {
  const tab = TAB_FOR[key];
  if (!tab) throw new Error("Aba desconhecida");
  const h = headers();
  const c = await fetch(`${G}/spreadsheets/${SHEET_ID}/values/'${tab}'!A1:L1000:clear`, { method: "POST", headers: h, body: "{}" });
  if (!c.ok) throw new Error(`Planilha [${c.status}]: ${await c.text()}`);
  const u = await fetch(`${G}/spreadsheets/${SHEET_ID}/values/'${tab}'!A1?valueInputOption=RAW`, { method: "PUT", headers: h, body: JSON.stringify({ values: rows }) });
  if (!u.ok) throw new Error(`Planilha [${u.status}]: ${await u.text()}`);
  cache = null;
}
