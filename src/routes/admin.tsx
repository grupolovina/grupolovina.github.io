import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { ImagePlus, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { foods as baseFoods, menus } from "@/data/menu";
import { wines as baseWines, winesTropical, type WineSection } from "@/data/menu/wines";
import type { Item, Section } from "@/data/menu/types";
import { dishPhoto } from "@/data/menu/photos";
import { sites } from "@/data/sites";
import { adminLogin, adminSave, adminUpload, getMenuDocs, parseDoc, DRINK_SLUGS } from "@/lib/menu.functions";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Painel — Grupo Lovina" },
      { name: "description", content: "Área restrita." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Painel — Grupo Lovina" },
      { property: "og:description", content: "Área restrita." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Admin,
});

const input = "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm";
const num = (v: string) => (v.trim() === "" ? undefined : Number(v.replace(",", ".")));

/** Reduz a foto para 600px em webp antes de enviar — site continua leve. */
async function toWebp(file: File): Promise<string> {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 600 / Math.max(bmp.width, bmp.height));
  const c = document.createElement("canvas");
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale);
  c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
  const blob: Blob = await new Promise((r) => c.toBlob((b) => r(b!), "image/webp", 0.78));
  const buf = new Uint8Array(await blob.arrayBuffer());
  let s = ""; for (const b of buf) s += String.fromCharCode(b);
  return btoa(s);
}

function Admin() {
  const [pw, setPw] = useState<string | null>(null);
  useEffect(() => setPw(sessionStorage.getItem("adm")), []);
  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Toaster />
      {pw ? <Editor pw={pw} onLogout={() => { sessionStorage.removeItem("adm"); setPw(null); }} /> : <Login onOk={(p) => { sessionStorage.setItem("adm", p); setPw(p); }} />}
    </div>
  );
}

function Login({ onOk }: { onOk: (p: string) => void }) {
  const login = useServerFn(adminLogin);
  const [err, setErr] = useState(false);
  return (
    <form className="mx-auto flex max-w-xs flex-col gap-3 pt-32" onSubmit={async (e) => {
      e.preventDefault();
      const p = String(new FormData(e.currentTarget).get("p") ?? "");
      const r = await login({ data: { password: p } });
      if (r.ok) onOk(p); else setErr(true);
    }}>
      <h1 className="text-center text-lg font-semibold">Painel</h1>
      <input name="p" type="password" placeholder="Senha" className={input} autoFocus />
      {err && <p className="text-center text-sm text-destructive">Senha incorreta</p>}
      <button className="rounded-full bg-primary py-2 text-sm font-medium text-primary-foreground">Entrar</button>
    </form>
  );
}

type Tab = { key: string; label: string };
const TABS: Tab[] = [
  { key: "foods", label: "Comidas (todas as casas)" },
  { key: "wines", label: "Vinhos (Fullano, Golfinho, Seixas)" },
  { key: "wines:lovinapontadecampina", label: "Vinhos — Lovina Ponta de Campina (em preparo)" },
  ...DRINK_SLUGS.map((s) => ({ key: `drinks:${s}`, label: `Bebidas — ${sites[s]!.name}` })),
];

function Editor({ pw, onLogout }: { pw: string; onLogout: () => void }) {
  const fetchDocs = useServerFn(getMenuDocs);
  const save = useServerFn(adminSave);
  const [tab, setTab] = useState("foods");
  const [data, setData] = useState<Record<string, unknown[]>>({});
  const [saving, setSaving] = useState(false);

  const [loadErr, setLoadErr] = useState(false);
  useEffect(() => {
    (async () => {
      try {
      const out: Record<string, unknown[]> = {};
      for (const s of DRINK_SLUGS) {
        const d = await fetchDocs({ data: { slug: s } });
        out["foods"] = parseDoc<Section[]>(d.foods) ?? baseFoods;
        if (s === "lovinapontadecampina") out["wines:lovinapontadecampina"] = parseDoc<WineSection[]>(d.wines) ?? winesTropical;
        else out["wines"] = parseDoc<WineSection[]>(d.wines) ?? baseWines;
        out[`drinks:${s}`] = parseDoc<Section[]>(d.drinks) ?? menus[s]?.drinks ?? [];
      }
      setData(out);
      } catch { setLoadErr(true); }
    })();
  }, [fetchDocs]);

  const cur = data[tab];
  const set = (v: unknown[]) => setData({ ...data, [tab]: v });

  return (
    <div className="mx-auto max-w-3xl px-4 pb-32 pt-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Editar cardápios</h1>
        <button onClick={onLogout} className="text-sm text-muted-foreground underline">Sair</button>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <button key={t.key} onClick={() => setTab(t.key)} className={`rounded-full border px-3 py-1.5 text-xs ${tab === t.key ? "border-primary bg-primary text-primary-foreground" : "border-border"}`}>{t.label}</button>
        ))}
      </div>
      {loadErr ? <p className="mt-10 text-sm text-destructive">Não foi possível carregar os cardápios. Recarregue a página.</p> : !cur ? <p className="mt-10 text-sm text-muted-foreground">Carregando…</p> :
        tab.startsWith("wines") ? <WineEditor pw={pw} v={cur as WineSection[]} set={set} /> :
        <SectionEditor pw={pw} v={cur as Section[]} set={set} photos={tab === "foods"} />}
      <div className="fixed inset-x-0 bottom-0 border-t border-border bg-background/95 p-3 backdrop-blur">
        <button disabled={saving || !cur} onClick={async () => {
          setSaving(true);
          try { await save({ data: { password: pw, key: tab, data: cur! } }); toast.success("Salvo! Já aparece no site."); }
          catch (e) { toast.error((e as Error).message); }
          setSaving(false);
        }} className="mx-auto block w-full max-w-3xl rounded-full bg-primary py-3 text-sm font-medium text-primary-foreground disabled:opacity-50">
          {saving ? "Salvando…" : `Salvar ${TABS.find((t) => t.key === tab)!.label}`}
        </button>
      </div>
    </div>
  );
}

function Photo({ pw, src, onChange }: { pw: string; src?: string | undefined; onChange: (url: string) => void }) {
  const upload = useServerFn(adminUpload);
  const [busy, setBusy] = useState(false);
  return (
    <label className="relative flex h-16 w-16 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-dashed border-border bg-muted" title="Enviar/trocar foto">
      {src ? <img src={src} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="h-5 w-5 text-muted-foreground" />}
      {busy && <span className="absolute inset-0 flex items-center justify-center bg-background/70 text-[10px]">enviando</span>}
      <input type="file" accept="image/*" className="hidden" onChange={async (e) => {
        const f = e.target.files?.[0]; if (!f) return;
        setBusy(true);
        try { const r = await upload({ data: { password: pw, base64: await toWebp(f) } }); onChange(r.url); toast.success("Foto enviada — lembre de salvar."); }
        catch (err) { toast.error((err as Error).message); }
        setBusy(false); e.target.value = "";
      }} />
    </label>
  );
}

function SectionEditor({ pw, v, set, photos }: { pw: string; v: Section[]; set: (v: Section[]) => void; photos: boolean }) {
  const upS = (i: number, s: Section) => set(v.map((x, k) => (k === i ? s : x)));
  return (
    <div className="mt-6 space-y-8">
      {v.length === 0 && <p className="text-sm text-muted-foreground">Ainda sem itens. Os clientes veem “chegam em breve”.</p>}
      {v.map((s, si) => {
        const upI = (ii: number, it: Item) => upS(si, { ...s, items: s.items.map((x, k) => (k === ii ? it : x)) });
        return (
          <section key={si} className="rounded-2xl border border-border p-4">
            <div className="flex gap-2">
              <input className={`${input} font-semibold`} value={s.t} onChange={(e) => upS(si, { ...s, t: e.target.value })} />
              <button onClick={() => confirm("Apagar categoria inteira?") && set(v.filter((_, k) => k !== si))} className="text-destructive" aria-label="Apagar categoria"><Trash2 className="h-4 w-4" /></button>
            </div>
            <ul className="mt-3 divide-y divide-border">
              {s.items.map((it, ii) => (
                <li key={ii} className="flex gap-3 py-3">
                  {photos && <Photo pw={pw} src={it.img ?? dishPhoto(it.n, s.t)} onChange={(url) => upI(ii, { ...it, img: url })} />}
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex gap-2">
                      <input className={input} placeholder="Nome" value={it.n} onChange={(e) => upI(ii, { ...it, n: e.target.value })} />
                      {(it.p !== undefined || (!it.opts && !it.dg && !it.b)) && (
                        <input className={`${input} w-24`} placeholder="Preço" inputMode="decimal" value={it.p ?? ""} onChange={(e) => upI(ii, { ...it, p: num(e.target.value) })} />
                      )}
                      <button onClick={() => upS(si, { ...s, items: s.items.filter((_, k) => k !== ii) })} className="text-destructive" aria-label="Apagar item"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <textarea className={input} rows={2} placeholder="Descrição" value={it.d ?? ""} onChange={(e) => upI(ii, { ...it, d: e.target.value || undefined })} />
                    {it.opts?.map((o, oi) => (
                      <div key={oi} className="flex gap-2 pl-4">
                        <input className={input} value={o.l} onChange={(e) => upI(ii, { ...it, opts: it.opts!.map((x, k) => (k === oi ? { ...x, l: e.target.value } : x)) })} />
                        <input className={`${input} w-24`} inputMode="decimal" placeholder="Preço" value={o.p ?? ""} onChange={(e) => upI(ii, { ...it, opts: it.opts!.map((x, k) => (k === oi ? { ...x, p: num(e.target.value) } : x)) })} />
                      </div>
                    ))}
                    {it.dg && (
                      <div className="flex gap-2 text-xs">
                        {(["Dose", "Garrafa"] as const).map((lbl, k) => (
                          <label key={lbl} className="flex items-center gap-1">{lbl}
                            <input className={`${input} w-24`} inputMode="decimal" value={it.dg![k] ?? ""} onChange={(e) => { const dg = [...it.dg!] as [number | null, number | null]; dg[k] = num(e.target.value) ?? null; upI(ii, { ...it, dg }); }} />
                          </label>
                        ))}
                      </div>
                    )}
                    {it.b && (
                      <div className="grid grid-cols-5 gap-1">
                        {it.b.map((bv, k) => (
                          <input key={k} title={s.bases?.[k]} className={`${input} px-1 text-center`} inputMode="decimal" value={bv} onChange={(e) => upI(ii, { ...it, b: it.b!.map((x, j) => (j === k ? num(e.target.value) ?? 0 : x)) })} />
                        ))}
                      </div>
                    )}
                  </div>
                </li>
              ))}
            </ul>
            <button onClick={() => upS(si, { ...s, items: [...s.items, { n: "Novo item", p: 0 }] })} className="mt-2 inline-flex items-center gap-1 text-sm text-primary"><Plus className="h-4 w-4" />Adicionar item</button>
          </section>
        );
      })}
      <button onClick={() => set([...v, { t: "Nova categoria", items: [] }])} className="inline-flex items-center gap-1 text-sm text-primary"><Plus className="h-4 w-4" />Adicionar categoria</button>
    </div>
  );
}

function WineEditor({ pw, v, set }: { pw: string; v: WineSection[]; set: (v: WineSection[]) => void }) {
  const upS = (i: number, s: WineSection) => set(v.map((x, k) => (k === i ? s : x)));
  return (
    <div className="mt-6 space-y-8">
      {v.map((s, si) => (
        <section key={si} className="rounded-2xl border border-border p-4">
          <input className={`${input} font-semibold`} value={s.t} onChange={(e) => upS(si, { ...s, t: e.target.value })} />
          <ul className="mt-3 divide-y divide-border">
            {s.wines.map((w, wi) => {
              const up = (n: Partial<typeof w>) => upS(si, { ...s, wines: s.wines.map((x, k) => (k === wi ? { ...x, ...n } : x)) });
              return (
                <li key={wi} className="flex gap-3 py-3">
                  <Photo pw={pw} src={w.img} onChange={(img) => up({ img })} />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex gap-2">
                      <input className={input} value={w.n} placeholder="Nome" onChange={(e) => up({ n: e.target.value })} />
                      <input className={`${input} w-24`} inputMode="decimal" value={w.p} onChange={(e) => up({ p: num(e.target.value) ?? 0 })} />
                      <button onClick={() => upS(si, { ...s, wines: s.wines.filter((_, k) => k !== wi) })} className="text-destructive" aria-label="Apagar vinho"><Trash2 className="h-4 w-4" /></button>
                    </div>
                    <div className="flex gap-2">
                      <input className={`${input} w-16`} value={w.f} placeholder="🇧🇷" onChange={(e) => up({ f: e.target.value })} />
                      <input className={input} value={w.o} placeholder="Origem" onChange={(e) => up({ o: e.target.value })} />
                    </div>
                    <textarea className={input} rows={2} value={w.h} placeholder="Harmoniza com…" onChange={(e) => up({ h: e.target.value })} />
                  </div>
                </li>
              );
            })}
          </ul>
          <button onClick={() => upS(si, { ...s, wines: [...s.wines, { n: "NOVO VINHO", o: "", f: "", h: "", p: 0 }] })} className="mt-2 inline-flex items-center gap-1 text-sm text-primary"><Plus className="h-4 w-4" />Adicionar vinho</button>
        </section>
      ))}
    </div>
  );
}
