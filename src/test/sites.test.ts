import { describe, expect, it } from "vitest";
import { RECRUITMENT_URL, sites } from "@/data/sites";

describe("sites", () => {
  it("restaurantes têm trabalhe conosco, Rancho da Ema não", () => {
    expect(RECRUITMENT_URL).toBe("https://recrutamentogrupolovina.lovable.app");
    for (const s of ["fullanopraia", "golfinhobar", "lovinaseixas", "lovinapontadecampina"]) expect(sites[s]?.showRecruitment).toBe(true);
    expect(sites["ranchodaema"]?.showRecruitment).toBe(false);
  });
  it("localizações corretas", () => {
    expect(sites["lovinapontadecampina"]?.location).toBe("Cabedelo, Paraíba");
    expect(sites["ranchodaema"]?.location).toBe("Cabaceiras, Paraíba");
    expect(sites["fullanopraia"]?.location).toBe("João Pessoa, Paraíba");
  });

  it.each([
    ["fullanopraia", "https://g.page/r/CXp3fbTR4SizEAE/review", "213124801.2131051404.13499542", "https://maps.apple/p/Fdiny3ChbSH..U"],
    ["golfinhobar", "https://g.page/r/CYivN-Msg1YdEAE/review", "213124801.2131051404.908395", "https://maps.apple/p/.iADLspDi4Zak2"],
    ["lovinaseixas", "https://g.page/r/CVwvXutm_kBuEAE/review", "213124800.2131313540.26722497", "https://maps.apple/p/2i6CiWS7WHm_gp"],
    ["lovinapontadecampina", "https://g.page/r/CTZgbdHka3V_EAE/review", "213124802.2131051409.3781528", "https://maps.apple/p/dq2ABZENhtwmRq"],
  ])("%s abre escolha de rota e usa sua avaliação oficial", (slug, review, wazeVenue, apple) => {
    const site = sites[slug];
    expect(site?.links.find((link) => link.label === "Como chegar")?.href).toBe("directions");
    expect(site?.links.find((link) => link.label === "Avalie-nos")?.href).toBe(review);
    expect(site?.directions?.google).toContain("https://www.google.com/maps/dir/");
    expect(site?.directions?.waze).toBe(`https://ul.waze.com/ul?venue_id=${wazeVenue}&overview=yes&utm_campaign=live_map&utm_source=waze_website&utm_medium=lm_share_location`);
    expect(site?.directions?.apple).toBe(apple);
  });

  it("Rancho da Ema mantém seu link direto de rota", () => {
    expect(sites["ranchodaema"]?.directions).toBeUndefined();
    expect(sites["ranchodaema"]?.links.find((link) => link.label === "Como chegar")?.href).toBe("https://maps.app.goo.gl/SposbsVwk455UTd59");
  });
});
