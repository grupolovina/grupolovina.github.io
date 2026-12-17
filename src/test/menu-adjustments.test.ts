import { describe, expect, it } from "vitest";
import { menus } from "@/data/menu";
import { tr } from "@/data/menu/i18n";
import { dishPhoto } from "@/data/menu/photos";
import placeholder from "@/assets/dishes/em-breve.webp.asset.json";

describe("ajustes combinados", () => {
  it.each([
    ["golfinhobar", "14rZ_f6Zkhog-3Xonbf9yN-MA4YwqgueH", "1gdk6vy38X5ePJjv2uYBCUkm6tEp3lLxt", "12AiDjQIEomneqJfD8OKLKN4mASRb09QD", "1nSUT-2FFaqkPy_z0MTZsqhs6H2PgNXHV"],
    ["lovinaseixas", "1iWv3JSPsIuJnox3agws5hIKyKDz6hJa5", "1WHtG-l03nuQ2gzK0MKxH9pat982Pu2qr", "1fdva-PnIteQpcGfhON58X9USTD7RArny", "1Betsxx8kfV1G7thlUycr09DiGmrWKzjA"],
    ["lovinapontadecampina", "1uN3_9s1xx-kmntM_VSLqb5dZSe5cXe1-", "1uBvmrnLsoEsPbS6CLvdIHdjjZL4uReSm", "13rln7nsVOrcygVlZH16NZTuQvMnzfznA", "1IGBzz_OP6Arg-612pGrjzfsZFF8j0F_a"],
  ])("%s usa os links enviados por idioma e preserva o português", (slug, pt, en, es, fr) => {
    const url = (id: string) => `https://drive.google.com/file/d/${id}/view?usp=sharing`;
    expect(menus[slug]?.drive).toEqual({ pt: url(pt), en: url(en), es: url(es), fr: url(fr) });
  });
  it("usa os links finais do Fullano por idioma e preserva o português", () => {
    expect(menus["fullanopraia"]?.drive).toEqual({
      pt: "https://drive.google.com/file/d/1kBpwxm-cRHu9dswNv-Xf0erTmQ4Mt2qH/view?usp=sharing",
      en: "https://drive.google.com/file/d/11O5nEPDoKkM5vkVrCh2lVg3mkZ714bqH/view?usp=sharing",
      es: "https://drive.google.com/file/d/1Eqy4R3zscbTLI6JqWuNrjARNuz5eVymJ/view?usp=sharing",
      fr: "https://drive.google.com/file/d/1TBLA5MUhBgGpJWFPvxBYy0b4Ge7K-YOz/view?usp=sharing",
    });
  });
  it.each(["pt", "en", "es", "fr"] as const)("traduz und em %s sem alterar quantidade", (lang) => {
    const unit = {pt:"und", en:"pcs", es:"uds", fr:"pièces"}[lang];
    for (const count of [1,6,7,14]) expect(tr(`${count} und`,lang)).toBe(`${count} ${unit}`);
    expect(tr("300g",lang)).toBe("300g");
  });
  it("substitui todas as fotos ilustrativas por uma única imagem Em breve", () => {
    for (const [name, section] of [["Feijão verde", "Guarnições"], ["Moqueca de peixe", "Peixes"], ["Pudim", "Sobremesas"], ["Prato novo", "Seção nova"]]) {
      if (!name || !section) throw new Error("Missing fixture");
      expect(dishPhoto(name, section)).toBe(placeholder.url);
    }
  });
});
