import { describe, expect, it } from "vitest";
import { menus, foods } from "@/data/menu";
import { wines, winesTropical } from "@/data/menu/wines";
import { drinksFullano } from "@/data/menu/drinks-fullano";
import { tr } from "@/data/menu/i18n";

describe("cardápios", () => {
  it("couvert por casa", () => {
    expect(menus["fullanopraia"]?.couvert).toBe(15);
    expect(menus["lovinaseixas"]?.couvert).toBe(10);
    expect(menus["lovinapontadecampina"]?.couvert).toBe(15);
    expect(menus["golfinhobar"]?.couvert).toBeUndefined();
  });
  it("Fullano usa seus cardápios estáticos atualizados", () => {
    expect(menus["fullanopraia"]?.drinks).toBe(drinksFullano);
    expect(menus["fullanopraia"]?.foods).toBe(foods);
  });
  it("Ponta de Campina tem carta exclusiva disponível", () => {
    expect(menus["lovinapontadecampina"]?.wines).toBe(true);
    for (const s of ["fullanopraia", "golfinhobar", "lovinaseixas"]) expect(menus[s]?.wines).toBe(true);
  });
  it("Tropical tem 20 vinhos em cinco seções na ordem enviada", () => {
    expect(winesTropical.map((s) => s.t)).toEqual(["Champagne", "Espumantes", "Vinhos brancos", "Vinhos rosés", "Vinhos tintos"]);
    expect(winesTropical.map((s) => s.wines.length)).toEqual([2, 5, 6, 4, 3]);
  });
  it("Tropical mantém um único preço por vinho conforme a carta", () => {
    expect(winesTropical.flatMap((s) => s.wines.map((w) => [w.n, w.p]))).toEqual([
      ["Veuve Clicquot", 1294], ["Moët & Chandon", 1294],
      ["Casa Perini Aquarela Moscatel Rosé", 169], ["Casa Perini Moscatel", 169],
      ["Chandon Brut", 259], ["Chandon Passion Rosé", 259], ["Rio Valley 0,0%", 98],
      ["Santa Loreto Sauvignon Blanc", 98], ["Esporão Pé Branco", 129], ["Casal Garcia Vinho Verde", 144],
      ["Confidencial Branco", 159], ["Alta Vista Vive Torrontés", 259], ["Esporão Bico Amarelo Vinho Verde", 264],
      ["Esperanto Primitivo Rosé", 137], ["Cabriz Rosé", 114], ["Mar Salgado Rosé", 117],
      ["Esteban Martín Garnacha Rosé", 98], ["Santa Loreto Tinto", 98],
      ["Narración Cabernet Sauvignon", 84], ["Esteban Martín Tinto", 84],
    ]);
  });
  it.each([
    ["fullanopraia", "1-e7kS3NyE00tgbnrTKdR61sjlettO4Xu"],
    ["golfinhobar", "1CUC98jnR8dk3HJ4GW_3VjNnWMBQkqeJM"],
    ["lovinaseixas", "1zmAPpMdOfpUcVbQD6mmdpQXA2R9TincF"],
  ])("%s usa seu próprio link de vinhos", (slug, id) => {
    expect(menus[slug]?.wineDrive).toBe(`https://drive.google.com/file/d/${id}/view?usp=sharing`);
  });
  it("Tropical usa o link exclusivo enviado para sua carta", () => {
    expect(menus["lovinapontadecampina"]?.wineDrive).toBe("https://drive.google.com/file/d/1MwSuZqlDu-yQWJsJQODg9aXxFH6vmOg8/view?usp=sharing");
  });
  it("carta de vinhos tem 20 vinhos", () => {
    expect(wines.reduce((n, s) => n + s.wines.length, 0)).toBe(20);
  });
  it("toda comida tem tradução", () => {
    const texts = foods.flatMap((s) => [s.t, ...s.items.flatMap((i) => [i.n, i.d, i.choose, ...(i.opts ?? []).filter((o) => o.p !== undefined && !/^\d/.test(o.l) || o.p === undefined).map((o) => o.l)])]).filter((x): x is string => !!x && !/^\d/.test(x) && x !== "Tilápia");
    const missing = texts.filter((t) => tr(t, "en") === t && t !== "Moqueca Lovina");
    expect(missing).toEqual([]);
  });
});
