export type Wine = { n: string; o: string; f: string; h: string; p: number; img?: string };
export type WineSection = { t: string; wines: Wine[] };

const FR = "🇫🇷", BR = "🇧🇷", CL = "🇨🇱", AR = "🇦🇷", PT = "🇵🇹", IT = "🇮🇹";

export const wines: WineSection[] = [
  { t: "Espumantes", wines: [
    { n: "Veuve Clicquot", o: "(Champagne, França)", f: FR, h: "casquinha de caranguejo, agulhinha recheada, camarão crocante.", p: 1294 },
    { n: "Casa Perini Aquarela", o: "(Serra Gaúcha)", f: BR, h: "casquinha de caranguejo, agulhinha recheada, camarão crocante.", p: 169 },
    { n: "Casa Perini Moscatel", o: "(Serra Gaúcha)", f: BR, h: "Harmoniza com banana nordestina, pudins, churros.", p: 169 },
    { n: "Chandon Brut", o: "(Serra Gaúcha)", f: BR, h: "camarão recheado com catupiry, camarão à romana, camarão crocante refeição.", p: 259 },
    { n: "Chandon Passion", o: "(Serra Gaúcha)", f: BR, h: "Camarão crocante, moqueca de banana-da-terra e peixe ao molho de camarão. Servir e consumir com gelo.", p: 259 },
    { n: "Casa Perini Fit Bubbles", o: "(Serra Gaúcha)", f: BR, h: "salada tropical, batata frita, tábua de frutas.", p: 159 },
  ] },
  { t: "Vinhos brancos", wines: [
    { n: "Santa Loreto Sauvignon Blanc", o: "(Vale Central, Chile)", f: CL, h: "queijo coalho, filé de agulha, isca de peixe.", p: 98 },
    { n: "Benjamin Chardonnay", o: "(Argentina)", f: AR, h: "camarão na manteiga de alho, belle meunière com camarão, chiclete de camarão.", p: 129 },
    { n: "Esporão Pé Branco", o: "(Alentejo, Portugal)", f: PT, h: "bolinho de bacalhau, peixe à belle meunière.", p: 129 },
    { n: "Casal Mendes Vinho Verde", o: "(Portugal)", f: PT, h: "ensopados, postas de peixe fritas, agulhinha frita.", p: 154 },
    { n: "Confidencial Branco", o: "(Portugal)", f: PT, h: "polvo com batata sauté, arroz de polvo.", p: 159 },
    { n: "Esperanto Pinot Grigio", o: "(Itália)", f: IT, h: "peixe ao molho de camarão, filé de frango grelhado.", p: 169 },
    { n: "Mar Salgado DOC Vinho Verde", o: "(Portugal)", f: PT, h: "caranguejo, lulinha crocante, peixe frito.", p: 174 },
    { n: "Alta Vista Vive Torrontés", o: "(Argentina)", f: AR, h: "moqueca Lovina, moqueca de peixe, moqueca de camarão.", p: 259 },
    { n: "Esporão Bico Amarelo Vinho Verde DOC", o: "(Minho, Portugal)", f: PT, h: "moqueca mista, peixe vermelho inteiro.", p: 264 },
  ] },
  { t: "Rosés", wines: [
    { n: "Santa Loreto Rosé de Syrah", o: "(Vale Central, Chile)", f: CL, h: "carne de sol, rubacão, caldinho de feijão.", p: 98 },
    { n: "Benjamin Rosé", o: "(Argentina)", f: AR, h: "pastelzinho, guiozas, isca de frango, camarão no abacaxi.", p: 129 },
    { n: "Confidencial Rosé", o: "(Portugal)", f: PT, h: "carne de sol paraibana, parmegianas, camarão com carne de sol.", p: 159 },
  ] },
  { t: "Tintos", wines: [
    { n: "Esporão Pé Tinto", o: "(Alentejo, Portugal)", f: PT, h: "picanha trinchada, filé bronzeado, parmegiana de filé, croquete de costela.", p: 129 },
    { n: "Confidencial Tinto", o: "(Portugal)", f: PT, h: "picanha importada, filé ao molho madeira, filézinho com fritas.", p: 129 },
  ] },
];

/** Carta exclusiva do Lovina Ponta de Campina (Tropical). */
export const winesTropical: WineSection[] = [
  {
    "t": "Champagne",
    "wines": [
      {
        "n": "Veuve Clicquot",
        "o": "(Champagne, França)",
        "f": "🇫🇷",
        "h": "casquinha de caranguejo, agulhinha recheada e camarão crocante.",
        "p": 1294
      },
      {
        "n": "Moët & Chandon",
        "o": "(Champagne, França)",
        "f": "🇫🇷",
        "h": "camarão à romana, lulinha crocante e bolinho de bacalhau.",
        "p": 1294
      }
    ]
  },
  {
    "t": "Espumantes",
    "wines": [
      {
        "n": "Casa Perini Aquarela Moscatel Rosé",
        "o": "(Serra Gaúcha, Vale Trentino)",
        "f": "🇧🇷",
        "h": "casquinha de caranguejo, agulhinha recheada e camarão crocante.",
        "p": 169
      },
      {
        "n": "Casa Perini Moscatel",
        "o": "(Serra Gaúcha)",
        "f": "🇧🇷",
        "h": "banana nordestina, pudins e churros.",
        "p": 169
      },
      {
        "n": "Chandon Brut",
        "o": "(Serra Gaúcha)",
        "f": "🇧🇷",
        "h": "camarão recheado com catupiry, camarão à romana e camarão crocante refeição.",
        "p": 259
      },
      {
        "n": "Chandon Passion Rosé",
        "o": "(Serra Gaúcha)",
        "f": "🇧🇷",
        "h": "camarão crocante, moqueca de banana da terra e peixe ao molho de camarão. Servir e consumir com gelo.",
        "p": 259
      },
      {
        "n": "Rio Valley 0,0%",
        "o": "(Vale do São Francisco)",
        "f": "🇧🇷",
        "h": "salada tropical, batata frita e tábua de frutas.",
        "p": 98
      }
    ]
  },
  {
    "t": "Vinhos brancos",
    "wines": [
      {
        "n": "Santa Loreto Sauvignon Blanc",
        "o": "(Vale Central, Chile)",
        "f": "🇨🇱",
        "h": "queijo coalho, filé de agulha e isca de peixe.",
        "p": 98
      },
      {
        "n": "Esporão Pé Branco",
        "o": "(Alentejo, Portugal)",
        "f": "🇵🇹",
        "h": "bolinho de bacalhau e peixe à belle meunière.",
        "p": 129
      },
      {
        "n": "Casal Garcia Vinho Verde",
        "o": "(Vinho Verde, Portugal)",
        "f": "🇵🇹",
        "h": "ensopados, postas de peixe fritas e agulhinha frita.",
        "p": 144
      },
      {
        "n": "Confidencial Branco",
        "o": "(Lisboa, Portugal)",
        "f": "🇵🇹",
        "h": "polvo com batatas coradas e arroz de polvo.",
        "p": 159
      },
      {
        "n": "Alta Vista Vive Torrontés",
        "o": "(Mendoza, Argentina)",
        "f": "🇦🇷",
        "h": "moqueca Lovina, moqueca de peixe e moqueca de camarão.",
        "p": 259
      },
      {
        "n": "Esporão Bico Amarelo Vinho Verde",
        "o": "(Vinho Verde, Portugal)",
        "f": "🇵🇹",
        "h": "moqueca mista e peixe vermelho inteiro.",
        "p": 264
      }
    ]
  },
  {
    "t": "Vinhos rosés",
    "wines": [
      {
        "n": "Esperanto Primitivo Rosé",
        "o": "(Puglia, Itália)",
        "f": "🇮🇹",
        "h": "carne de sol paraibana, parmegiana de frango e camarão ao molho de tomate.",
        "p": 137
      },
      {
        "n": "Cabriz Rosé",
        "o": "(Dão, Portugal)",
        "f": "🇵🇹",
        "h": "pastelzinho, guiozas, isca de frango e camarão no abacaxi.",
        "p": 114
      },
      {
        "n": "Mar Salgado Rosé",
        "o": "(Lisboa, Portugal)",
        "f": "🇵🇹",
        "h": "caranguejo ao molho de coco, lulinha crocante e camarão na manteiga de alho.",
        "p": 117
      },
      {
        "n": "Esteban Martín Garnacha Rosé",
        "o": "(Cariñena, Espanha)",
        "f": "🇪🇸",
        "h": "carne de sol tradicional, rubacão da Dona Sandra e caldinho de feijão.",
        "p": 98
      }
    ]
  },
  {
    "t": "Vinhos tintos",
    "wines": [
      {
        "n": "Santa Loreto Tinto",
        "o": "(Vale Central, Chile)",
        "f": "🇨🇱",
        "h": "picanha trinchada com fritas, filé ao molho madeira e parmegiana de filé.",
        "p": 98
      },
      {
        "n": "Narración Cabernet Sauvignon",
        "o": "(Vale Central, Chile)",
        "f": "🇨🇱",
        "h": "picanha importada, filé bronzeado e filezinho com fritas.",
        "p": 84
      },
      {
        "n": "Esteban Martín Tinto",
        "o": "(Cariñena, Espanha)",
        "f": "🇪🇸",
        "h": "croquete de costela, carne de sol tradicional e arrumadinho especial.",
        "p": 84
      }
    ]
  }
];
