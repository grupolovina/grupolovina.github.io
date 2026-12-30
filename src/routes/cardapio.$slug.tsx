import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { sites } from "@/data/sites";
import { menus, foods } from "@/data/menu";
import { LANGS, type Lang, type Section } from "@/data/menu/types";
import { getMenuDocs, parseDoc } from "@/lib/menu.functions";
import { tr } from "@/data/menu/i18n";
import { MenuSection, sectionId } from "@/components/site/MenuSection";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { Logo } from "@/components/site/Logo";
import { Flag } from "@/components/site/Flag";
import { Button } from "@/components/ui/button";
import octopusAsset from "@/assets/polvo-cardapio.webp.asset.json";

const AVISO = "NÃO ACEITAMOS TICKET REFEIÇÃO. NÃO ACEITAMOS CHEQUES. NÃO NOS RESPONSABILIZAMOS POR PERTENCES DEIXADOS NO BAR. SE BEBER, NÃO DIRIJA. SE DIRIGIR, NÃO BEBA. NÃO VENDEMOS BEBIDA ALCOÓLICA PARA MENORES DE 18 ANOS. SOMOS UMA EMPRESA QUE PREZA PELO MEIO AMBIENTE. SENDO ASSIM, RESPEITANDO O PERÍODO DE DEFESO DE ITENS COMO, POR EXEMPLO, O CARANGUEJO, PODEREMOS TER A AUSÊNCIA DE CERTOS PRODUTOS EM DETERMINADOS MOMENTOS DO ANO.";
const PAGAMENTO = ["NÃO ACEITAMOS TICKET REFEIÇÃO", "ACEITAMOS CARTÕES DE CRÉDITO, DÉBITO E PIX", "NÃO ACEITAMOS CHEQUES", "10% OPCIONAL"];
const LANG_LABEL: Record<Lang, string> = { pt: "Português", en: "English", es: "Español", fr: "Français" };

export const Route = createFileRoute("/cardapio/$slug")({
  validateSearch: (s: Record<string, unknown>): { lang: Lang } => ({
    lang: LANGS.includes(s["lang"] as Lang) ? (s["lang"] as Lang) : "pt",
  }),
  loader: async ({ params }) => {
    const site = sites[params.slug];
    const menu = menus[params.slug];
    if (!site || !menu) throw notFound();
    const docs = await getMenuDocs({ data: { slug: params.slug } }).catch(() => ({ foods: null, wines: null, drinks: null }));
    return { slug: params.slug, foods: parseDoc<Section[]>(docs.foods) ?? foods, drinks: parseDoc<Section[]>(docs.drinks) ?? menu.drinks };
  },
  head: ({ params }) => {
    const name = sites[params.slug]?.name ?? "Grupo Lovina";
    return {
      meta: [
        { title: `Cardápio ${name} — Menu` },
        { name: "description", content: `Cardápio completo do ${name} em português, inglês, espanhol e francês.` },
        { property: "og:title", content: `Cardápio ${name}` },
        { property: "og:description", content: `Comidas, bebidas e preços do ${name}.` },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary" },
      ],
    };
  },
  component: MenuPage,
});

function MenuPage() {
  const { slug, foods: savedFoods, drinks: savedDrinks } = Route.useLoaderData();
  const { lang } = Route.useSearch();
  const site = sites[slug];
  const menu = menus[slug];
  const t = (x: string, v?: string | number) => tr(x, lang, v);
  const [tab, setTab] = useState<"food" | "drinks">("food");
  if (!site || !menu) return null;
  const foods = menu.foods ?? savedFoods;
  const drinks = menu.foods ? menu.drinks : savedDrinks;
  const sections = tab === "food" ? foods : (drinks ?? []);

  return (
    <div className="relative isolate min-h-screen bg-background text-foreground" translate="no" lang={lang}>
      <div aria-hidden="true" data-testid="menu-watermark" className="menu-watermark"
        style={{ maskImage: `url("${octopusAsset.url}")` }} />
      <header className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-2xl items-center justify-between gap-3 px-5">
          <Link to={`/${slug}` as "/"} aria-label={t("Voltar")} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border"><ArrowLeft className="h-4 w-4" /></Link>
          <div className="flex gap-1 rounded-full border border-border p-1 text-xs">
            {LANGS.map((l) => (
              <Link key={l} to="/cardapio/$slug" params={{ slug }} search={{ lang: l }} replace
                aria-label={LANG_LABEL[l]} title={LANG_LABEL[l]}
                className={`flex items-center rounded-full px-2 py-1.5 transition-all ${l === lang ? "bg-primary" : "opacity-50 hover:opacity-100"}`}>
                <Flag lang={l} className="h-4 w-6 rounded-[3px] shadow-sm" />
              </Link>
            ))}
          </div>
          <ThemeToggle />
        </div>
        <div className="mx-auto max-w-2xl px-5 pb-3">
          <div className="grid grid-cols-2 gap-1 rounded-full bg-muted p-1 text-sm">
            {(["food", "drinks"] as const).map((k) => (
              <Button key={k} variant="ghost" type="button" aria-pressed={tab === k} onClick={() => { setTab(k); window.scrollTo({ top: 0 }); }}
                className={`rounded-full py-2 font-medium transition-colors ${tab === k ? "bg-card text-foreground shadow-sm" : "text-muted-foreground"}`}>
                {t(k === "food" ? "Comidas" : "Bebidas")}
              </Button>
            ))}
          </div>
          {sections.length > 0 && (
            <nav className="-mx-5 mt-3 flex gap-2 overflow-x-auto px-5 pb-1 text-xs [scrollbar-width:none]">
              {sections.map((s) => (
                <a key={s.t} href={`#${sectionId(s.t)}`} className="shrink-0 rounded-full border border-border px-3 py-1.5 text-muted-foreground transition-colors hover:text-foreground">{t(s.t)}</a>
              ))}
            </nav>
          )}
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-2xl px-5 pb-16 animate-fade-up">
        <div className="flex flex-col items-center pt-8 text-center">
          {site.logoSvg && <Logo src={site.logoSvg} label={site.name} className="h-24 w-24 text-foreground" />}
          <p className="eyebrow mt-2">{t("Cardápio")}</p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight">{site.name}</h1>
        </div>

        {sections.map((s) => <MenuSection key={s.t} s={s} lang={lang} photos={tab === "food"} />)}
        {tab === "drinks" && !drinks?.length && (
          <p className="mt-10 rounded-2xl border border-border p-6 text-center text-sm text-muted-foreground">{t("As bebidas deste cardápio chegam em breve.")}</p>
        )}

        <section className="mt-14 space-y-6 rounded-3xl bg-secondary p-6 text-sm text-secondary-foreground">
          <div>
            <h2 className="eyebrow">{t(menu.foods ? (menu.couvert === undefined ? "Taxa de serviço" : "Couvert e taxa de serviço") : "Taxas e legislação")}</h2>
            <ul className="mt-2 space-y-1">
              {menu.couvert !== undefined && <li>{t("Cobramos R$ {v} de couvert (por pessoa)", menu.couvert)}</li>}
              {menu.legislation && <li>{t(menu.legislation)}</li>}
              <li>{t("10% do garçom opcional")}</li>
              {!menu.foods && <li>{t("(LEGISLAÇÃO ESTADUAL - PARAÍBA) LEI Nº 9904 DE 05/10/2012")}</li>}
              <li><span className="inline-block rounded border border-current px-1.5 py-0.5 text-[10px] font-semibold">{menu.foods ? "PROCON JOÃO PESSOA" : "PROCON"}</span></li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow">{t("Avisos")}</h2>
            <p className="mt-2 text-xs leading-relaxed opacity-80">{t(menu.notice ?? AVISO)}</p>
          </div>
          <div>
            <h2 className="eyebrow">{t("Formas de pagamento")}</h2>
            <ul className="mt-2 space-y-1 text-xs">{PAGAMENTO.map((p) => <li key={p}>{t(p)}</li>)}</ul>
          </div>
        </section>

        <div className="mt-10 text-center">
          <p className="text-sm text-muted-foreground">{t("Prefere ver o cardápio original?")}</p>
          <a href={menu.drive[lang]} target="_blank" rel="noreferrer" className="link-pill mx-auto mt-3 max-w-xs">
            <span>{t("Ver no Google Drive")}</span><ArrowUpRight className="h-4 w-4 opacity-60" />
          </a>
        </div>
      </main>
    </div>
  );
}
