import type { Section } from "./types";

export const drinksFullano: Section[] = [
  { t: "Soft drinks", items: [
    { n: "Café expresso", p: 9, brand: "São Braz" },
    { n: "Cappuccino", p: 10, brand: "São Braz" },
    { n: "Água sem gás", p: 7 },
    { n: "Água com gás", p: 8 },
    { n: "Schweppes Citrus / Tônica", p: 10 },
    { n: "H2OH! (limão ou limoneto)", p: 13 },
    { n: "Coco verde", p: 10 },
    { n: "Suco — copo", d: "(kiwi, maracujá, morango, abacaxi, acerola, cajá, caju, goiaba, graviola, manga ou limão.)", p: 14 },
    { n: "Suco — jarra", p: 29 },
    { n: "Refrigerante KS ou lata", d: "(Fanta, Guaraná Antarctica, Guaraná Zero, Coca-Cola, Coca-Cola Zero, Soda.)", p: 10 },
    { n: "Energético Red Bull", d: "(Tradicional, Zero, Tropical, Melancia.)", p: 20 },
  ] },
  { t: "Cervejas", items: [
    { n: "Stella Pure Gold", opts: [{ l: "600ml", p: 29 }, { l: "Long neck", p: 19 }] },
    { n: "Original", opts: [{ l: "600ml", p: 23 }] },
    { n: "Heineken", opts: [{ l: "600ml", p: 25 }, { l: "Long neck", p: 18 }] },
    { n: "Amstel", opts: [{ l: "600ml", p: 19 }] },
    { n: "Corona", opts: [{ l: "600ml", p: 29 }, { l: "Long neck", p: 19 }] },
    { n: "Heineken 0,0%", opts: [{ l: "Long neck", p: 18 }] },
    { n: "Heineken Ultimate", opts: [{ l: "Long neck", p: 18 }] },
    { n: "Sol", opts: [{ l: "Long neck", p: 17 }] },
  ] },
  { t: "Gins e vodkas", items: [
    { n: "Tanqueray Ten", dg: [null, 394] }, { n: "Tanqueray London", dg: [32, 379] }, { n: "Beefeater", dg: [28, 309] },
    { n: "Absolut Elyx", dg: [null, 549] }, { n: "Grey Goose", dg: [36, 489] }, { n: "Absolut", dg: [21, 269] }, { n: "Smirnoff", dg: [10, 139] },
  ] },
  { t: "Whisky", items: [
    { n: "Royal Salute", dg: [null, 1999] }, { n: "Johnnie Walker Gold Label", dg: [null, 749] }, { n: "Johnnie Walker Black Label", dg: [36, 499] },
    { n: "Old Parr", dg: [27, 379] }, { n: "Chivas 12 anos", dg: [26, 349] }, { n: "Ballantine's 10 anos", dg: [22, 289] },
    { n: "Johnnie Walker Red Label", dg: [20, 279] }, { n: "Black & White", dg: [15, 199] }, { n: "Jameson", dg: [34, 299] },
  ] },
  { t: "Drinks clássicos", items: [
    { n: "Aperol Spritz", d: "Aperol, espumante, água com gás e fatia de laranja", p: 39 },
    { n: "Jameson Fresh", d: "Whisky Jameson, suco de limão, xarope de toranja e manjericão", p: 34 },
  ] },
  { t: "Drinks — escolha a base", intro: "Cada drink pode sair sem álcool ou com a base que o cliente escolher. Legendas:",
    bases: ["Sem álcool", "Vodka, gin ou rum nacional", "Cachaça", "Vodka importada", "Gin importado"],
    extrasTitle: "Adicionais da Caipifruta", extras: [{ l: "Acréscimo de leite condensado", p: 4 }, { l: "Servido no abacaxi", p: 10 }],
    items: [
      { n: "Drink Lovina", d: "Coquetel de frutas com leite condensado e creme de leite, finalizado com sorvete.", b: [32, 38, 38, 44, 49] },
      { n: "Moscow Mule", d: "Base, suco de limão, hortelã e espuma de limão siciliano.", b: [24, 35, 35, 39, 45] },
      { n: "Apple", d: "Base, xarope de maçã verde, suco de maçã, limão, hortelã e água tônica.", b: [30, 36, 36, 42, 46] },
      { n: "Tônica", d: "Base, água tônica, especiarias e fatias de laranja.", b: [18, 32, 32, 36, 39] },
      { n: "Rosso", d: "Base, morango, xarope de morango, água tônica e limão siciliano.", b: [30, 37, 37, 43, 48] },
      { n: "Mojito morango ou limão", d: "Base, soda, morango ou limão-taiti e hortelã.", b: [24, 34, 34, 38, 44] },
      { n: "Piña colada", d: "Base, suco de abacaxi, leite de coco e leite condensado.", b: [32, 38, 38, 44, 49] },
      { n: "Soda italiana", d: "Água com gás, xarope de frutas e gelo (consultar sabores).", b: [22, 29, 29, 35, 39] },
      { n: "Caipifruta", d: "Escolha a fruta — limão, abacaxi, morango, kiwi, uva, maracujá, frutas da estação e frutas vermelhas (consultar opções).", b: [22, 29, 26, 36, 42] },
    ] },
  { t: "Destilados", items: [
    { n: "Licor doce de leite", dg: [40, null] }, { n: "Licor 43", dg: [35, null] }, { n: "Licor Amarula", dg: [35, null] },
    { n: "Tequila prata", dg: [29, null] }, { n: "Aperol", dg: [19, null] }, { n: "Campari", dg: [12, 179] }, { n: "Rum Bacardi", dg: [12, 159] },
    { n: "Rum Montilla", dg: [12, null] }, { n: "Martini Bianco", dg: [10, null] }, { n: "Conhaque Domecq", dg: [10, null] },
  ] },
  { t: "Cachaça Preciosa do Vale", items: [
    { n: "Cristal", dg: [8, 30] }, { n: "Umburana, Tropicana, Red Velvet, Favo de Mel", dg: [11, 44] }, { n: "Blend", dg: [13, 54] },
  ] },
];
