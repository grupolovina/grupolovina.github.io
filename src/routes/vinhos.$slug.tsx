import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { sites } from "@/data/sites";
import { menus } from "@/data/menu";
import { wines as baseWines, winesTropical, type WineSection } from "@/data/menu/wines";
import { getMenuDocs, parseDoc } from "@/lib/menu.functions";
import { brl } from "@/data/menu/types";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { Logo } from "@/components/site/Logo";
import { CountryFlag } from "@/components/site/CountryFlag";

const sid = (s: string) => s.normalize("NFD").replace(/[^\w]+/g, "-").toLowerCase();

export const Route = createFileRoute("/vinhos/$slug")({
  loader: async ({ params }) => {
    const menu = menus[params.slug];
    if (!sites[params.slug] || !menu) throw notFound();
    if (!menu.wines) return { slug: params.slug, wines: [] as WineSection[] };
    const docs = await getMenuDocs({ data: { slug: params.slug } }).catch(() => ({ foods: null, wines: null, drinks: null }));
    return { slug: params.slug, wines: parseDoc<WineSection[]>(docs.wines) ?? (params.slug === "lovinapontadecampina" ? winesTropical : baseWines) };
  },
  head: ({ params }) => {
    const name = sites[params.slug]?.name ?? "Grupo Lovina";
    return {
      meta: [
        { title: `Carta de vinhos — ${name}` },
        { name: "description", content: `Espumantes, brancos, rosés e tintos do ${name}, com sugestões de harmonização.` },
        { property: "og:title", content: `Carta de vinhos — ${name}` },
        { property: "og:description", content: `Vinhos e harmonizações do ${name}.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: WinePage,
});

function WinePage() {
  const { slug, wines } = Route.useLoaderData();
  const site = sites[slug];
  const menu = menus[slug];
  if (!site || !menu) return null;
  return (
    <div className="min-h-screen bg-background text-foreground" translate="no">
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-2xl items-center justify-between gap-3 px-5">
          <Link to={`/${slug}` as "/"} aria-label="Voltar" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"><ArrowLeft className="h-4 w-4" /></Link>
          <ThemeToggle />
        </div>
        {wines.length > 0 && (
          <div className="mx-auto max-w-2xl px-5 pb-3">
            <nav className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-1 text-xs [scrollbar-width:none]">
              {wines.map((s) => (
                <a key={s.t} href={`#${sid(s.t)}`} className="shrink-0 rounded-full border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground">{s.t}</a>
              ))}
            </nav>
          </div>
        )}
      </header>
      <main className="mx-auto max-w-2xl px-5 pb-16 animate-fade-up">
        <div className="pt-10 text-center">
          {slug === "lovinapontadecampina" && site.logoSvg && <Logo src={site.logoSvg} label="Lovina" className="mx-auto mb-3 h-20 w-40 text-foreground" />}
          <p className="eyebrow">{site.name}</p>
          <h1 className="mt-2 text-2xl font-semibold tracking-[0.2em]">CARTA DE VINHOS</h1>
        </div>
        {!menu.wines && <p className="mt-10 rounded-2xl border border-border p-6 text-center text-sm text-muted-foreground">A carta de vinhos desta casa está sendo preparada e chega em breve.</p>}
        {wines.map((s) => (
          <section key={s.t} id={sid(s.t)} className="scroll-mt-32 pt-10">
            <h2 className="text-xl font-light tracking-tight sm:text-2xl">{s.t}</h2>
            <ul className="mt-4 divide-y divide-border">
              {s.wines.map((w) => (
                <li key={w.n} className="flex gap-3 py-4">
                  {w.img && <img src={w.img} alt="" loading="lazy" width={56} height={56} className="h-14 w-14 shrink-0 rounded-xl border border-border object-cover" />}
                  <div className="min-w-0 flex-1">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-sm font-semibold">{w.n}</p>
                    <span className="shrink-0 text-sm font-semibold tabular-nums">{brl(w.p)}</span>
                  </div>
                  <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground"><CountryFlag country={w.f} />{w.o}</p>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{/^Harmoniza com/.test(w.h) ? w.h : <><span className="font-medium text-foreground">Harmoniza com:</span> {w.h}</>}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        ))}
        {menu.wines && menu.wineDrive && <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">Prefere ver a carta original?</p>
          <a href={menu.wineDrive} target="_blank" rel="noreferrer" className="link-pill mx-auto mt-3 max-w-xs">
            <span>Ver no Google Drive</span><ArrowUpRight className="h-4 w-4 opacity-60" />
          </a>
        </div>}
      </main>
    </div>
  );
}
