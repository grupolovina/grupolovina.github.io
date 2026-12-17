import fullano from "@/assets/fullano.webp.asset.json";
import golfinho from "@/assets/golfinho.webp.asset.json";
import seixas from "@/assets/seixas.webp.asset.json";
import rancho from "@/assets/rancho_logo.webp.asset.json";
import logoFullano from "@/assets/logo_fullano.svg.asset.json";
import logoGolfinho from "@/assets/logo_golfinho.svg.asset.json";
import logoLovina from "@/assets/logo_lovina.svg.asset.json";

export const RECRUITMENT_URL = "https://recrutamentogrupolovina.lovable.app";
export const RESERVAS_WA = "https://api.whatsapp.com/send/?phone=5583994086376";
export const EVENTOS_WA = "https://api.whatsapp.com/send/?phone=5583994086376&text&type=phone_number&app_absent=0";
export const GRUPO_MAP =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.3933067429944!2d-34.83408602388459!3d-7.080319069405219!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4fc3baa94ffd1dc5%3A0x9daab31e7f2bcdf6!2sGrupo%20Lovina!5e0!3m2!1spt-BR!2sbr!4v1795549157099!5m2!1spt-BR!2sbr";

/** href "menu" abre a escolha de idioma do cardápio; "/" volta ao Grupo Lovina */
export type SiteLink = { label: string; href: string };
export type Directions = { google: string; waze: string; apple: string };
export type Site = {
  slug: string;
  name: string;
  location: string;
  logo: string;
  logoRound?: boolean;
  /** SVG de uma cor — exibido como máscara na cor do tema */
  logoSvg?: string;
  socials: { tiktok: string; instagram: string; youtube: string };
  links: SiteLink[];
  directions?: Directions;
  map: string;
  showRecruitment: boolean;
  theme?: "rancho";
};

const common = (directions: Directions, avalie: string) => ({
  directions,
  links: [
    { label: "Cardápios", href: "menu" },
    { label: "Como chegar", href: "directions" },
    { label: "Avalie-nos", href: avalie },
    { label: "Reservas", href: RESERVAS_WA },
    { label: "Eventos", href: EVENTOS_WA },
    { label: "Grupo Lovina", href: "/" },
  ] satisfies SiteLink[],
});

export const sites: Record<string, Site> = {
  fullanopraia: {
    slug: "fullanopraia",
    name: "Fullano Praia",
    location: "João Pessoa, Paraíba",
    logo: fullano.url,
    logoSvg: logoFullano.url,
    socials: {
      tiktok: "https://www.tiktok.com/@fullano.praia",
      instagram: "https://www.instagram.com/fullanopraia/",
      youtube: "https://youtube.com/@fullanopraia",
    },
    ...common(
      {
        google: "https://www.google.com/maps/dir/-7.0804655,-34.8316566/Fullano+Praia,+Av.+Gov.+Argemiro+de+Figueiredo,+1932+-+Jardim+Oceania,+Jo%C3%A3o+Pessoa+-+PB,+58037-030/@-7.0803978,-34.8339213,17z/data=!3m1!4b1!4m10!4m9!1m1!4e1!1m5!1m1!1s0x7acddbace616bab:0xb328e1d1b47d777a!2m2!1d-34.8310255!2d-7.080363!3e0?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
        waze: "https://ul.waze.com/ul?venue_id=213124801.2131051404.13499542&overview=yes&utm_campaign=live_map&utm_source=waze_website&utm_medium=lm_share_location",
        apple: "https://maps.apple/p/Fdiny3ChbSH..U",
      },
      "https://g.page/r/CXp3fbTR4SizEAE/review",
    ),
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.3929296719266!2d-34.8310255!3d-7.080362999999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7acddbace616bab%3A0xb328e1d1b47d777a!2sFullano%20Praia%20%7C%20Bar%20%7C%20Restaurante%20em%20Jo%C3%A3o%20Pessoa!5e0!3m2!1spt-BR!2sbr!4v1744721049608!5m2!1spt-BR!2sbr",
    showRecruitment: true,
  },
  golfinhobar: {
    slug: "golfinhobar",
    name: "Golfinho Bar",
    location: "João Pessoa, Paraíba",
    logo: golfinho.url,
    logoSvg: logoGolfinho.url,
    socials: {
      tiktok: "https://www.tiktok.com/@golfinho.bar",
      instagram: "https://www.instagram.com/golfinhobar/",
      youtube: "https://youtube.com/@golfinhobarerestaurante",
    },
    ...common(
      {
        google: "https://www.google.com/maps/dir/-7.0804655,-34.8316566/Golfinho+Bar+e+Restaurante,+Av.+Gov.+Argemiro+de+Figueiredo,+1890+-+Jardim+Oceania,+Jo%C3%A3o+Pessoa+-+PB,+58037-030/@-7.079992,-34.8342965,17z/data=!3m1!4b1!4m10!4m9!1m1!4e1!1m5!1m1!1s0x7acdda532c64cab:0x1d56832ce337af88!2m2!1d-34.831274!2d-7.080732!3e0?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
        waze: "https://ul.waze.com/ul?venue_id=213124801.2131051404.908395&overview=yes&utm_campaign=live_map&utm_source=waze_website&utm_medium=lm_share_location",
        apple: "https://maps.apple/p/.iADLspDi4Zak2",
      },
      "https://g.page/r/CYivN-Msg1YdEAE/review",
    ),
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.389762328949!2d-34.83127399999999!3d-7.0807319999999985!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7acdda532c64cab%3A0x1d56832ce337af88!2sGolfinho%20Bar%20e%20Restaurante%20em%20Jo%C3%A3o%20Pessoa!5e0!3m2!1spt-BR!2sbr!4v1744733775076!5m2!1spt-BR!2sbr",
    showRecruitment: true,
  },
  lovinaseixas: {
    slug: "lovinaseixas",
    name: "Lovina Seixas",
    location: "João Pessoa, Paraíba",
    logo: seixas.url,
    logoSvg: logoLovina.url,
    socials: {
      tiktok: "https://www.tiktok.com/@lovina.seixas",
      instagram: "https://www.instagram.com/lovinaseixas/",
      youtube: "https://youtube.com/@lovinaseixass",
    },
    ...common(
      {
        google: "https://www.google.com/maps/dir/-7.0804655,-34.8316566/Lovina+Seixas+%7C+Bar+%7C+Restaurante,+R.+dos+Pescadores,+426+-+SEIXAS,+Jo%C3%A3o+Pessoa+-+PB,+58045-530/@-7.120454,-34.8653354,13z/data=!3m1!4b1!4m10!4m9!1m1!4e1!1m5!1m1!1s0x7acdd2f2ce0e95f:0x6e40fe66eb5e2f5c!2m2!1d-34.793482!2d-7.1555135!3e0?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
        waze: "https://ul.waze.com/ul?venue_id=213124800.2131313540.26722497&overview=yes&utm_campaign=live_map&utm_source=waze_website&utm_medium=lm_share_location",
        apple: "https://maps.apple/p/2i6CiWS7WHm_gp",
      },
      "https://g.page/r/CVwvXutm_kBuEAE/review",
    ),
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3958.74448013092!2d-34.796056923978696!3d-7.155513492848975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7acdd2f2ce0e95f%3A0x6e40fe66eb5e2f5c!2sLovina%20Seixas%20%7C%20Bar%20%7C%20Restaurante%20em%20Jo%C3%A3o%20Pessoa!5e0!3m2!1spt-BR!2sbr!4v1744740002495!5m2!1spt-BR!2sbr",
    showRecruitment: true,
  },
  lovinapontadecampina: {
    slug: "lovinapontadecampina",
    name: "Lovina Ponta de Campina",
    location: "Cabedelo, Paraíba",
    logo: seixas.url,
    logoSvg: logoLovina.url,
    socials: {
      tiktok: "https://www.tiktok.com/@lovinapontadecampina",
      instagram: "https://www.instagram.com/lovinapontadecampina/",
      youtube: "https://youtube.com/@lovinapontadecampina",
    },
    ...common(
      {
        google: "https://www.google.com/maps/dir/-7.0804655,-34.8316566/Lovina+Ponta+de+Campina+%7C+Bar+%7C+Restaurante+em+Cabedelo,+R.+Vitorino+Cardoso,+908+-+Ponta+de+Campina,+Cabedelo+-+PB,+58101-510/@-7.0521328,-34.8610822,14z/data=!3m1!4b1!4m10!4m9!1m1!4e1!1m5!1m1!1s0x7acde44c582b275:0x7f756be4d16d6036!2m2!1d-34.8302167!2d-7.0293149!3e0?entry=ttu&g_ep=EgoyMDI2MTIwOC4wIKXMDSoASAFQAw%3D%3D",
        waze: "https://ul.waze.com/ul?venue_id=213124802.2131051409.3781528&overview=yes&utm_campaign=live_map&utm_source=waze_website&utm_medium=lm_share_location",
        apple: "https://maps.apple/p/dq2ABZENhtwmRq",
      },
      "https://g.page/r/CTZgbdHka3V_EAE/review",
    ),
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3959.82952248235!2d-34.8302167!3d-7.029314899999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7acde44c582b275%3A0x7f756be4d16d6036!2sLovina%20Ponta%20de%20Campina%20%7C%20Bar%20%7C%20Restaurante%20em%20Cabedelo!5e0!3m2!1spt-BR!2sbr!4v1744735646655!5m2!1spt-BR!2sbr",
    showRecruitment: true,
  },
  ranchodaema: {
    slug: "ranchodaema",
    name: "Rancho da Ema",
    location: "Cabaceiras, Paraíba",
    logo: rancho.url,
    logoRound: true,
    theme: "rancho",
    socials: {
      tiktok: "https://www.tiktok.com/@ranchodaema",
      instagram: "https://www.instagram.com/ranchodaema/",
      youtube: "https://youtube.com/@ranchodaemaa",
    },
    links: [
      { label: "Conheça Cabaceiras", href: "https://www.cabaceiras.pb.gov.br/" },
      { label: "Como chegar", href: "https://maps.app.goo.gl/SposbsVwk455UTd59" },
      { label: "Estrutura", href: "https://www.instagram.com/stories/highlights/17880133145621983/" },
      { label: "Reservas", href: "https://wa.me/5583993673962?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20informa%C3%A7%C3%B5es%20sobre%20o%20Rancho%20da%20Ema" },
      { label: "Eventos", href: EVENTOS_WA },
      { label: "Grupo Lovina", href: "/" },
    ],
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3955.8223165752433!2d-36.29442449999999!3d-7.4848631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7a935788d891e45%3A0x6749517b71c5b299!2sHotel%20fazenda%20Rancho%20da%20Ema!5e0!3m2!1spt-BR!2sbr!4v1745935133073!5m2!1spt-BR!2sbr",
    showRecruitment: false,
  },
};
