import { describe, expect, it } from "vitest";
import { menus } from "@/data/menu";
import { drinksFullano } from "@/data/menu/drinks-fullano";
import { foods } from "@/data/menu/foods";
import type { Item } from "@/data/menu/types";

type Expected = Pick<Item, "p" | "opts" | "dg" | "b">;
const expectedDrinks: [string, string, Expected][] = [
  ["Soft drinks", "Café expresso", { p: 9 }],
  ["Soft drinks", "Cappuccino", { p: 10 }],
  ["Soft drinks", "Água sem gás", { p: 7 }],
  ["Soft drinks", "Água com gás", { p: 8 }],
  ["Soft drinks", "Schweppes Citrus / Tônica", { p: 10 }],
  ["Soft drinks", "H2OH! (limão ou limoneto)", { p: 13 }],
  ["Soft drinks", "Coco verde", { p: 10 }],
  ["Soft drinks", "Suco — copo", { p: 14 }],
  ["Soft drinks", "Suco — jarra", { p: 29 }],
  ["Soft drinks", "Refrigerante KS ou lata", { p: 10 }],
  ["Soft drinks", "Energético Red Bull", { p: 20 }],
  ["Cervejas", "Stella Pure Gold", { opts: [{ l: "600ml", p: 29 }, { l: "Long neck", p: 19 }] }],
  ["Cervejas", "Original", { opts: [{ l: "600ml", p: 23 }] }],
  ["Cervejas", "Heineken", { opts: [{ l: "600ml", p: 25 }, { l: "Long neck", p: 18 }] }],
  ["Cervejas", "Amstel", { opts: [{ l: "600ml", p: 19 }] }],
  ["Cervejas", "Corona", { opts: [{ l: "600ml", p: 29 }, { l: "Long neck", p: 19 }] }],
  ["Cervejas", "Heineken 0,0%", { opts: [{ l: "Long neck", p: 18 }] }],
  ["Cervejas", "Heineken Ultimate", { opts: [{ l: "Long neck", p: 18 }] }],
  ["Cervejas", "Sol", { opts: [{ l: "Long neck", p: 17 }] }],
  ["Gins e vodkas", "Tanqueray Ten", { dg: [null, 394] }],
  ["Gins e vodkas", "Tanqueray London", { dg: [32, 379] }],
  ["Gins e vodkas", "Beefeater", { dg: [28, 309] }],
  ["Gins e vodkas", "Absolut Elyx", { dg: [null, 549] }],
  ["Gins e vodkas", "Grey Goose", { dg: [36, 489] }],
  ["Gins e vodkas", "Absolut", { dg: [21, 269] }],
  ["Gins e vodkas", "Smirnoff", { dg: [10, 139] }],
  ["Whisky", "Royal Salute", { dg: [null, 1999] }],
  ["Whisky", "Johnnie Walker Gold Label", { dg: [null, 749] }],
  ["Whisky", "Johnnie Walker Black Label", { dg: [36, 499] }],
  ["Whisky", "Old Parr", { dg: [27, 379] }],
  ["Whisky", "Chivas 12 anos", { dg: [26, 349] }],
  ["Whisky", "Ballantine's 10 anos", { dg: [22, 289] }],
  ["Whisky", "Johnnie Walker Red Label", { dg: [20, 279] }],
  ["Whisky", "Black & White", { dg: [15, 199] }],
  ["Whisky", "Jameson", { dg: [34, 299] }],
  ["Drinks clássicos", "Aperol Spritz", { p: 39 }],
  ["Drinks clássicos", "Jameson Fresh", { p: 34 }],
  ["Drinks — escolha a base", "Drink Lovina", { b: [32, 38, 38, 44, 49] }],
  ["Drinks — escolha a base", "Moscow Mule", { b: [24, 35, 35, 39, 45] }],
  ["Drinks — escolha a base", "Apple", { b: [30, 36, 36, 42, 46] }],
  ["Drinks — escolha a base", "Tônica", { b: [18, 32, 32, 36, 39] }],
  ["Drinks — escolha a base", "Rosso", { b: [30, 37, 37, 43, 48] }],
  ["Drinks — escolha a base", "Mojito morango ou limão", { b: [24, 34, 34, 38, 44] }],
  ["Drinks — escolha a base", "Piña colada", { b: [32, 38, 38, 44, 49] }],
  ["Drinks — escolha a base", "Soda italiana", { b: [22, 29, 29, 35, 39] }],
  ["Drinks — escolha a base", "Caipifruta", { b: [22, 29, 26, 36, 42] }],
  ["Destilados", "Licor doce de leite", { dg: [40, null] }],
  ["Destilados", "Licor 43", { dg: [35, null] }],
  ["Destilados", "Licor Amarula", { dg: [35, null] }],
  ["Destilados", "Tequila prata", { dg: [29, null] }],
  ["Destilados", "Aperol", { dg: [19, null] }],
  ["Destilados", "Campari", { dg: [12, 179] }],
  ["Destilados", "Rum Bacardi", { dg: [12, 159] }],
  ["Destilados", "Rum Montilla", { dg: [12, null] }],
  ["Destilados", "Martini Bianco", { dg: [10, null] }],
  ["Destilados", "Conhaque Domecq", { dg: [10, null] }],
  ["Cachaça Preciosa do Vale", "Cristal", { dg: [8, 30] }],
  ["Cachaça Preciosa do Vale", "Umburana, Tropicana, Red Velvet, Favo de Mel", { dg: [11, 44] }],
  ["Cachaça Preciosa do Vale", "Blend", { dg: [13, 54] }],
];

describe("cardápio atualizado do Fullano Praia", () => {
  it.each(expectedDrinks)("%s / %s mantém preço e formato enviados", (section, name, expected) => {
    const item = drinksFullano.find((s) => s.t === section)?.items.find((i) => i.n === name);
    expect(item).toBeDefined();
    expect({
      ...("p" in expected ? { p: item?.p } : {}),
      ...("opts" in expected ? { opts: item?.opts } : {}),
      ...("dg" in expected ? { dg: item?.dg } : {}),
      ...("b" in expected ? { b: item?.b } : {}),
    }).toEqual(expected);
  });

  it("mantém 75 comidas e 59 bebidas na ordem enviada", () => {
    expect(menus["fullanopraia"]?.foods).toBe(foods);
    expect(foods.map((s) => s.items.length)).toEqual([8, 7, 8, 6, 10, 1, 8, 4, 6, 7, 10]);
    expect(drinksFullano.map((s) => s.items.length)).toEqual([11, 8, 7, 9, 2, 9, 10, 3]);
    expect(drinksFullano.reduce((total, s) => total + s.items.length, 0)).toBe(59);
  });

  it("cobra R$ 15 de couvert e aplica a legislação enviada", () => {
    expect(menus["fullanopraia"]?.couvert).toBe(15);
    expect(menus["fullanopraia"]?.legislation).toBe("CONFORME AS LEIS ESTADUAIS Nº 9.904/2012 E Nº 13.652/2025, COM ALTERAÇÕES DA LEI Nº 14.304/2026.");
  });
});
