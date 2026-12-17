import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, Instagram, Linkedin, Youtube, Star, Mail, Phone, Menu, X, Plus } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "@/components/site/ThemeToggle";
import { GRUPO_MAP, RECRUITMENT_URL } from "@/data/sites";
import grupoLogo from "@/assets/logo_grupo.svg.asset.json";
import { Logo } from "@/components/site/Logo";
import hero from "@/assets/hero.mp4.asset.json";
import cFullano from "@/assets/card_fullano.webp.asset.json";
import cSeixas from "@/assets/card_seixas.webp.asset.json";
import cGolfinho from "@/assets/card_golfinho.webp.asset.json";
import cTropical from "@/assets/card_tropical.webp.asset.json";
import cRancho from "@/assets/card_ranchodaema.webp.asset.json";
import av1 from "@/assets/av1.webp.asset.json";
import av2 from "@/assets/av2.webp.asset.json";
import av3 from "@/assets/av3.webp.asset.json";
import av4 from "@/assets/av4.webp.asset.json";
import av5 from "@/assets/av5.webp.asset.json";
import av6 from "@/assets/av6.webp.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Grupo Lovina — Descubra o sabor da Paraíba" },
      { name: "description", content: "Conheça os restaurantes e experiências do Grupo Lovina em João Pessoa, Cabedelo e Cabaceiras." },
      { property: "og:title", content: "Grupo Lovina — Descubra o sabor da Paraíba" },
      { property: "og:description", content: "Restaurantes à beira-mar e hotel fazenda: Fullano Praia, Golfinho Bar, Lovina Seixas, Lovina Ponta de Campina e Rancho da Ema." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Home,
});

const places = [
  { name: "Fullano Praia", slug: "/fullanopraia", where: "Bessa · João Pessoa", rating: 4.4, reviews: 6850, img: cFullano.url, desc: "Frutos do mar frescos, chopp gelado e música ao vivo no Bessa." },
  { name: "Lovina Seixas", slug: "/lovinaseixas", where: "Seixas · João Pessoa", rating: 4.2, reviews: 3934, img: cSeixas.url, desc: "Lounges com jacuzzi e vista para as piscinas naturais do Seixas." },
  { name: "Golfinho Bar", slug: "/golfinhobar", where: "Bessa · João Pessoa", rating: 4.3, reviews: 5748, img: cGolfinho.url, desc: "Mais de 35 anos de tradição, pratos regionais e a melhor vista do mar." },
  { name: "Lovina Ponta de Campina", slug: "/lovinapontadecampina", where: "Cabedelo", rating: 4.4, reviews: 9720, img: cTropical.url, desc: "Ambiente familiar, música ao vivo e um dia inteiro de sol e mar." },
  { name: "Rancho da Ema", slug: "/ranchodaema", where: "Cabaceiras", rating: 4.6, reviews: 47, img: cRancho.url, desc: "Hotel fazenda no coração do Cariri, na Roliúde Nordestina." },
] as const;

const values = [
  ["Sabor autêntico", "Pratos tradicionais com ingredientes frescos e receitas de família."],
  ["Respeito ao mar e à terra", "Sustentabilidade em todas as nossas operações."],
  ["Hospitalidade paraibana", "Atendimento caloroso que faz você se sentir em casa."],
  ["Experiências memoráveis", "Momentos que ficam na memória de quem nos visita."],
] as const;

const reviews = [
  { name: "Joel Hideki Takei", place: "Fullano Praia", avatar: av1.url, text: "Ambiente gostoso à beira-praia, estrutura muito boa de chuveiros e banheiros. Atendimento bom e local maravilhoso." },
  { name: "Sidnei Pereira", place: "Lovina Ponta de Campina", avatar: av2.url, text: "Lindo lugar, beira-mar, águas calmas e quentes, muito agradável, show ao vivo, bastante mesas." },
  { name: "Jaqueline Tamasauskas", place: "Golfinho Bar", avatar: av3.url, text: "Ótimo lugar, super ventilado, comida muito bem servida. Fomos muito bem atendidos. Recomendo!" },
  { name: "Patricia Braga", place: "Lovina Seixas", avatar: av4.url, text: "Ótimo restaurante de praia, toaletes climatizados, chuveiros pós-mar e cardápio com preços honestos." },
  { name: "Claudio Andre", place: "Rancho da Ema", avatar: av5.url, text: "Do atendimento ao café da manhã, da piscina aos atrativos. Sensacional. Recomendo conhecer." },
  { name: "Robson Siqueira", place: "Fullano Praia", avatar: av6.url, text: "Ótimo lugar para curtir o final de semana, ótimas bandas, excelente atendimento." },
];

const faqs = [
  ["Como faço uma reserva?", "Entre em contato pelo WhatsApp (83) 99408-6376. Nossa equipe vai ajudar a garantir sua mesa."],
  ["Qual o horário de funcionamento?", "Fullano Praia: seg a sex, 09h às 18h; sáb e dom, 09h às 19h. Golfinho Bar, Lovina Seixas e Lovina Ponta de Campina: todos os dias, 09h às 18h."],
  ["Vocês aceitam grupos grandes?", "Sim! Para grupos acima de 10 pessoas, recomendamos reservar com antecedência."],
  ["Há opções vegetarianas/veganas?", "Sim, todos os nossos restaurantes oferecem opções vegetarianas e veganas."],
  ["Vocês têm estacionamento?", "A maioria das casas possui estacionamento próprio ou conveniado. Consulte a equipe do local."],
  ["Quais formas de pagamento?", "Cartões de crédito e débito, PIX e dinheiro. Alguns locais aceitam vale-refeição."],
  ["Há música ao vivo?", "Sim, várias casas têm música ao vivo em dias específicos. Acompanhe nossas redes."],
] as const;

const nav = [
  ["Sobre nós", "#sobre"],
  ["Restaurantes", "#restaurantes"],
  ["FAQ", "#faq"],
] as const;

function Home() {
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-30 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <Link to="/" className="flex items-center gap-3">
            <Logo src={grupoLogo.url} label="" className="h-11 w-11 text-foreground" />
            <span className="text-sm font-semibold tracking-[0.3em]">GRUPO LOVINA</span>
          </Link>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            {nav.map(([l, h]) => <a key={h} href={h} className="text-muted-foreground transition-colors hover:text-foreground">{l}</a>)}
            <a href={RECRUITMENT_URL} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-4 py-2 font-medium text-primary-foreground transition-opacity hover:opacity-90">Trabalhe conosco</a>
            <ThemeToggle />
          </nav>
          <div className="flex items-center gap-2 md:hidden">
            <ThemeToggle />
            <button aria-label="Menu" onClick={() => setOpen(!open)} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border">
              {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
        {open && (
          <nav className="flex flex-col gap-1 border-t border-border px-5 py-4 md:hidden">
            {nav.map(([l, h]) => <a key={h} href={h} onClick={() => setOpen(false)} className="py-2">{l}</a>)}
            <a href={RECRUITMENT_URL} target="_blank" rel="noreferrer" className="mt-2 rounded-full bg-primary px-4 py-3 text-center font-medium text-primary-foreground">Trabalhe conosco</a>
          </nav>
        )}
      </header>

      {/* Hero com vídeo */}
      <section className="relative isolate flex min-h-[86vh] items-end overflow-hidden">
        <video src={hero.url} autoPlay muted loop playsInline preload="metadata" className="absolute inset-0 -z-20 h-full w-full object-cover" />
        <div className="absolute inset-0 -z-10 bg-overlay" />
        <div className="mx-auto w-full max-w-6xl px-5 pb-16 text-on-overlay animate-fade-up">
          <p className="text-xs font-medium uppercase tracking-[0.35em] opacity-80">Paraíba · desde a beira-mar ao sertão</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-light leading-[1.1] sm:text-6xl">
            Descubra o <span className="font-semibold">sabor</span>,<br />viva a experiência.
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed opacity-85 sm:text-base">
            Os restaurantes e experiências gastronômicas mais incríveis da Paraíba. Avaliado por mais de 25.284 clientes.
          </p>
          <a href="#restaurantes" className="mt-8 inline-flex items-center gap-2 rounded-full border border-on-overlay/40 px-6 py-3 text-sm font-medium transition-colors hover:bg-on-overlay hover:text-on-overlay-ink">
            Conheça nossas casas <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      {/* Restaurantes */}
      <section id="restaurantes" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-24">
        <p className="eyebrow">Vivencie o melhor da Paraíba</p>
        <h2 className="mt-3 text-3xl font-light sm:text-4xl">Descubra suas melhores <span className="font-semibold">experiências</span></h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {places.map((p) => (
            <Link key={p.slug} to={p.slug} className="group overflow-hidden rounded-2xl border border-border bg-card transition-transform hover:-translate-y-1">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={p.img} alt={p.name} loading="lazy" width={1000} height={640} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <p className="eyebrow">{p.where}</p>
                  <span className="flex items-center gap-1 text-xs"><Star className="h-3.5 w-3.5 fill-star text-star" />{p.rating} <span className="text-muted-foreground">({p.reviews.toLocaleString("pt-BR")})</span></span>
                </div>
                <h3 className="mt-2 flex items-center justify-between text-lg font-semibold">{p.name}<ArrowUpRight className="h-4 w-4 opacity-50 transition-opacity group-hover:opacity-100" /></h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="scroll-mt-20 bg-secondary text-secondary-foreground">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:grid-cols-[1fr_1.4fr]">
          <div>
            <p className="eyebrow">Sobre nós</p>
            <h2 className="mt-3 text-3xl font-light sm:text-4xl">Lugares de encontro, <span className="font-semibold">celebração</span> e novos sabores.</h2>
          </div>
          <div className="grid gap-8 sm:grid-cols-2">
            {values.map(([t, d], i) => (
              <div key={t} className="border-t border-border pt-5">
                <span className="text-xs font-medium opacity-50">0{i + 1}</span>
                <h3 className="mt-2 font-semibold">{t}</h3>
                <p className="mt-1 text-sm leading-relaxed opacity-75">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Avaliações */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-5">
        <p className="eyebrow">Nossas avaliações</p>
        <h2 className="mt-3 text-3xl font-light sm:text-4xl">Reconhecido por <span className="font-semibold">+25.284</span> no Google</h2>
      </div>
      {/* Carrossel: a lista é duplicada para o movimento ser contínuo. Velocidade em styles.css (.marquee) */}
      <div className="marquee-wrap mt-12 overflow-hidden">
        <div className="marquee flex w-max gap-5">
          {[...reviews, ...reviews].map((r, idx) => (
            <figure key={idx} aria-hidden={idx >= reviews.length} className="flex w-[300px] shrink-0 flex-col rounded-2xl border border-border bg-card p-6 sm:w-[360px]">
              <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} className="h-3.5 w-3.5 fill-star text-star" />)}</div>
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed">“{r.text}”</blockquote>
              <figcaption className="mt-6 flex items-center gap-3">
                <img src={r.avatar} alt="" width={36} height={36} loading="lazy" className="h-9 w-9 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-medium">{r.name}</p>
                  <p className="text-xs text-muted-foreground">{r.place}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl scroll-mt-20 px-5 pb-24">
        <p className="eyebrow text-center">Perguntas frequentes</p>
        <h2 className="mt-3 text-center text-3xl font-light">Tire suas <span className="font-semibold">dúvidas</span></h2>
        <div className="mt-10 divide-y divide-border border-y border-border">
          {faqs.map(([q, a]) => (
            <details key={q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {q}<Plus className="h-4 w-4 shrink-0 transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold tracking-[0.3em]">GRUPO LOVINA</p>
            <p className="mt-4 text-sm leading-relaxed opacity-75">
              Nossa missão é oferecer a melhor experiência gastronômica da Paraíba. Venha viver momentos inesquecíveis e provar pratos únicos da nossa culinária.
            </p>
            <div className="mt-6 flex gap-3">
              {[["https://www.instagram.com/grupolovina/", Instagram, "Instagram"], ["https://www.linkedin.com/company/grupolovina/", Linkedin, "LinkedIn"], ["https://www.youtube.com/@GrupoLovina", Youtube, "YouTube"]].map(([h, I, l]) => {
                const Icon = I as typeof Instagram;
                return <a key={l as string} href={h as string} target="_blank" rel="noreferrer" aria-label={l as string} className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:bg-primary-foreground hover:text-primary"><Icon className="h-4 w-4" /></a>;
              })}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.3em] opacity-60">Contato</p>
            <a href="https://wa.me/5583994086376" className="mt-4 flex items-center gap-2 text-sm hover:underline"><Phone className="h-4 w-4" />(83) 99408-6376</a>
            <a href="mailto:lovinagrupo@gmail.com" className="mt-3 flex items-center gap-2 text-sm hover:underline"><Mail className="h-4 w-4" />lovinagrupo@gmail.com</a>
            <a href={RECRUITMENT_URL} target="_blank" rel="noreferrer" className="mt-3 flex items-center gap-2 text-sm hover:underline"><ArrowUpRight className="h-4 w-4" />Trabalhe conosco</a>
          </div>
          <div className="overflow-hidden rounded-2xl border border-primary-foreground/20">
            <iframe title="Mapa Grupo Lovina" src={GRUPO_MAP} className="block h-52 w-full" loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen />
          </div>
        </div>
        <p className="border-t border-primary-foreground/15 py-6 text-center text-xs opacity-60">Copyright © 2026 · Grupo Lovina</p>
      </footer>
    </div>
  );
}
