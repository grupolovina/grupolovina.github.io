import type { Section } from "./types";

const LM = "Com maionese de limão.";
const RS = "Com molho rosé.";

/** Comidas — iguais em todos os restaurantes. */
export const foods: Section[] = [
  { t: "Pediu, chegou!", items: [
    { n: "Casquinha de caranguejo", q: "200g", p: 49 },
    { n: "Ensopado de caranguejo", q: "200g", p: 39 },
    { n: "Ensopado de camarão", q: "200g", p: 44 },
    { n: "Ensopado de marisco", q: "200g", p: 34 },
    { n: "Ensopado de peixe", q: "200g", p: 39 },
    { n: "Caldinho de feijão", q: "150ml", p: 22 },
    { n: "Caranguejo água e sal", q: "1 und", p: 14 },
    { n: "Caranguejo ao molho de coco", q: "1 und", p: 14 },
  ] },
  { t: "Entradinhas", items: [
    { n: "Camarão recheado com catupiry", q: "6 und", d: LM, p: 86 },
    { n: "Filé de agulhinha recheado com camarão", q: "7 und", d: LM, p: 89 },
    { n: "Guiozas fritas", q: "6 und", d: "Com molho usuzukuri.", p: 44 },
    { n: "Queijo coalho na chapa", q: "160g", d: "Com geleia de pimenta.", p: 39 },
    { n: "Bolinho de bacalhau", q: "6 und", d: LM, p: 44 },
    { n: "Croquete de costela", q: "6 und", d: RS, p: 44 },
    { n: "Pastelzinho artesanal", q: "6 und", p: 49, choose: "Escolha o sabor", opts: [
      { l: "Carne (molho rosé)" }, { l: "Queijo (molho rosé)" }, { l: "Camarão cream cheese (maionese de limão)" }, { l: "Misto (2 de cada sabor, molho rosé)" },
    ] },
  ] },
  { t: "Petiscos do mar", items: [
    { n: "Polvo com batatas coradas", q: "200g", d: LM, p: 194 },
    { n: "Lulinha crocante", q: "150g", d: LM, p: 69 },
    { n: "Camarão à romana", q: "200g", d: LM, p: 129 },
    { n: "Camarão crocante", q: "200g", d: LM, p: 129 },
    { n: "Camarão na manteiga de alho com fritas", q: "300g", d: LM, p: 139 },
    { n: "Filé de agulha", q: "14 und", d: LM, p: 89 },
    { n: "Agulhinha frita", q: "200g", d: "Com limão.", p: 78 },
    { n: "Isca de peixe", q: "200g", d: LM, opts: [{ l: "Pescada amarela", p: 94 }, { l: "Tilápia", p: 78 }] },
  ] },
  { t: "Petiscos da terra", items: [
    { n: "Picanha importada trinchada com fritas", q: "200g", d: RS, p: 124 },
    { n: "Filezinho com fritas", q: "250g", d: RS, p: 119 },
    { n: "Carne de sol da terrinha", d: "Carne de sol (300g), queijo coalho (80g) e bolinhos de macaxeira. Com molho rosé.", p: 129 },
    { n: "Isca de frango", q: "250g", d: RS, p: 74 },
    { n: "Batata frita", q: "300g", d: RS, p: 42 },
    { n: "Bolinho de macaxeira", q: "300g", d: RS, p: 42 },
  ] },
  { t: "Refeições terra", items: [
    { n: "Picanha importada na chapa", q: "400g", d: "Com feijão verde, arroz branco, farofa e vinagrete.", p: 279 },
    { n: "Filé ao molho madeira", q: "400g", d: "Medalhões de mignon ao molho madeira, com arroz e purê de batata.", p: 259 },
    { n: "Filé bronzeado", q: "400g", d: "Medalhões de mignon selados com arroz de brócolis e batata frita.", p: 249 },
    { n: "Parmegiana de filé", q: "300g", d: "Com espaguete ao sugo ou arroz branco e batata frita.", p: 259 },
    { n: "Carne de sol paraibana", q: "400g", d: "Bife de carne de sol na chapa, sob fatia de queijo coalho dourada, com rubacão paraibano e farofa crocante.", p: 189 },
    { n: "Carne de sol tradicional", q: "400g", d: "Bife de carne de sol na chapa, com feijão verde, arroz branco, farofa crocante, vinagrete e bolinhos de macaxeira.", p: 189 },
    { n: "Rubacão da dona Sandra", d: "Arroz e feijão verde cremosos com cubos de queijo coalho, carne de sol e calabresa, na manteiga de garrafa.", opts: [
      { l: "Individual (150g carne de sol)", p: 79 }, { l: "Duplo (300g carne de sol)", p: 159 },
    ] },
    { n: "Arrumadinho especial", q: "300g", d: "Feijão verde, farofa e vinagrete com cubos de carne de sol (300g), queijo coalho (80g) e calabresa (100g).", p: 149 },
    { n: "Parmegiana de frango", q: "600g", people: 4, d: "Com espaguete ao sugo ou arroz branco e batata frita.", p: 214 },
    { n: "Filé de frango grelhado", d: "Com arroz de brócolis e batatas coradas.", opts: [{ l: "Individual (180g)", p: 69 }, { l: "Duplo (360g)", p: 134 }] },
  ] },
  { t: "Saladas", items: [
    { n: "Salada tropical", d: "Mix de folhas, frutas e verduras, com a proteína da sua escolha e molho de limão.", opts: [
      { l: "Simples", p: 39 }, { l: "Frango (180g)", p: 59 }, { l: "Filé (150g)", p: 79 }, { l: "Camarão (150g)", p: 89 },
    ] },
  ] },
  { t: "Peixes", items: [
    { n: "Filé de tilápia grelhada", q: "180g", d: "Com arroz de brócolis e batatas coradas.", opts: [{ l: "Individual", p: 79 }] },
    { n: "Peixe ao molho de camarão", d: "Com arroz branco e batata frita.", opts: [
      { l: "Filé de pescada (400g peixe, 150g camarão)", p: 224 }, { l: "Filé de tilápia (360g peixe, 150g camarão)", p: 184 },
    ] },
    { n: "Peixe à belle meunière com camarão", d: "Com arroz branco e batatas coradas.", opts: [
      { l: "Filé de pescada (400g peixe, 150g camarão)", p: 224 }, { l: "Filé de tilápia (360g peixe, 150g camarão)", p: 184 },
    ] },
    { n: "Peixe à belle meunière sem camarão", d: "Com arroz branco e batatas coradas.", opts: [
      { l: "Filé de pescada (400g)", p: 194 }, { l: "Filé de tilápia (360g)", p: 154 },
    ] },
    { n: "Moqueca de peixe", q: "800g", d: "Com pirão, arroz branco e farofa de dendê.", opts: [{ l: "Pescada amarela", p: 289 }] },
    { n: "Posta de pescada amarela", d: "Com pirão, arroz branco, salada e batata frita.", opts: [
      { l: "500g", p: 179 }, { l: "600g", p: 239 }, { l: "700g", p: 269 }, { l: "800g", p: 299 },
    ] },
    { n: "Posta de meca", d: "Com pirão, salada, batata frita e arroz branco.", opts: [
      { l: "500g", p: 179 }, { l: "600g", p: 209 }, { l: "700g", p: 239 }, { l: "800g", p: 269 },
    ] },
    { n: "Peixe vermelho inteiro frito", d: "Com pirão de peixe, arroz branco, salada e batata frita.", opts: [
      { l: "800g", p: 239 }, { l: "1kg", p: 299 }, { l: "1,2kg", p: 359 }, { l: "1,5kg", p: 429 }, { l: "2kg", p: 549 },
    ] },
  ] },
  { t: "Frutos do mar", items: [
    { n: "Moqueca Lovina", people: 3, d: "Tentáculos de polvo (100g), posta de pescada amarela (500g), filés de camarão (150g), anéis de lula (150g) com pirão de peixe, arroz branco e farofa de dendê.", p: 349 },
    { n: "Moqueca mista", d: "Filé de camarão (300g), posta de pescada amarela (500g) com pirão de peixe, arroz branco e farofa de dendê.", p: 249 },
    { n: "Moqueca de banana da terra", d: "Com arroz branco e farofa de dendê.", opts: [{ l: "Individual", p: 79 }, { l: "Duplo", p: 159 }] },
    { n: "Arroz de polvo", q: "300g", people: 2, p: 249 },
  ] },
  { t: "Refeições de camarão", items: [
    { n: "Moqueca de camarão", q: "300g", d: "Com pirão de peixe, arroz branco e farofa de dendê.", p: 199 },
    { n: "Parmegiana de camarão", q: "300g", d: "Com espaguete ao sugo ou arroz branco e batata frita.", p: 249 },
    { n: "Chiclete de camarão", q: "300g", d: "Filé de camarão refogado com molho de tomate, creme de leite e catupiry, entre camadas de purê, gratinado com muçarela e batata palha. Com arroz branco.", p: 199 },
    { n: "Camarão no abacaxi", q: "300g", d: "Filé de camarão refogado com abacaxi, creme de leite e leite de coco, gratinado com muçarela e servido no abacaxi com arroz branco.", p: 199 },
    { n: "Camarão ao molho de tomate", q: "300g", d: "Com arroz branco e purê de batata.", p: 199 },
    { n: "Camarão crocante refeição", d: "Com arroz de brócolis e purê de batata.", opts: [{ l: "Individual (150g)", p: 98 }, { l: "Duplo (300g)", p: 194 }] },
  ] },
  { t: "Sobremesas", items: [
    { n: "Banana nordestina", d: "Banana empanada com doce de leite ou ganache de chocolate e sorvete de creme.", p: 48 },
    { n: "Taça suprema", p: 48, choose: "Escolha o sabor", opts: [
      { l: "Maltine: com ganache de chocolate e Ovomaltine." }, { l: "Doce de leite: com doce de leite e paçoca de amendoim." },
    ] },
    { n: "Pudim", p: 48, choose: "Escolha a versão", opts: [{ l: "Tradicional com calda de açúcar." }, { l: "Pistache e creme de pistache." }] },
    { n: "Petit gâteau de chocolate", d: "Com sorvete de creme.", p: 48 },
    { n: "Churros de doce de leite", d: "Com sorvete de creme.", p: 48 },
    { n: "Tábua de frutas", d: "Cinco tipos de frutas da estação (consultar o atendente).", p: 39 },
    { n: "Abacaxi refrescante", d: "Abacaxi em fatias com raspas de limão.", p: 29 },
  ] },
  { t: "Guarnições", note: { l: "Troca de acompanhamento", p: 10 }, items: [
    { n: "Arroz branco", p: 22 }, { n: "Arroz com brócolis", p: 28 }, { n: "Feijão verde", p: 28 },
    { n: "Espaguete ao sugo ou alho e óleo", p: 28 }, { n: "Purê de batata", p: 28 }, { n: "Pirão de peixe", p: 28 },
    { n: "Farofa crocante", p: 14 }, { n: "Vinagrete", p: 14 }, { n: "Batatas coradas", p: 34 }, { n: "Legumes cozidos", p: 34 },
  ] },
];
