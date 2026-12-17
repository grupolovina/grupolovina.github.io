# Manual de manutenção do site — Grupo Lovina

Guia simples, passo a passo. Você não precisa saber programar para a maioria das mudanças.

> **Regra de ouro:** cardápios, bebidas e vinhos se editam **na planilha** ou no **painel /admin** — sem mexer no código.
> Todo o resto (botões, cards, fotos, vídeo, avaliações) se edita **no código**: peça aqui no chat do Lovable ou siga os passos abaixo.

---

## 1. Cardápios (o que você mais vai editar)

### Onde editar
Você tem **duas opções**, que fazem a mesma coisa:

1. **Planilha Google "Cardápios Grupo Lovina"** — https://docs.google.com/spreadsheets/d/1pwYf36Uo2pNfSlVKAwV9HxSZNTSrWzcqxBoK1DWP2UI/edit
2. **Painel do site** — abra `seusite.com/admin`, digite a senha.

As mudanças aparecem no site em até **30 segundos**.

### Abas da planilha (e no painel)
| Aba | Vale para |
|---|---|
| Comidas | as 4 casas (Fullano, Golfinho, Seixas, Ponta de Campina) |
| Vinhos | Fullano, Golfinho e Seixas |
| Vinhos Lovina Ponta de Campina | só o Ponta de Campina (em preparo, escondida do cliente) |
| Bebidas Fullano Praia / Golfinho Bar / Lovina Seixas / Lovina Ponta de Campina | cada casa separada |

### Cada linha = um item
- **Categoria**: o nome da seção (ex.: "Petiscos"). Linhas com a mesma categoria ficam juntas, na ordem da planilha.
- **Nome**, **Descrição**, **Preço** (pode escrever `9,90` ou `9.90`).
- **Foto**: cole o link de uma imagem (ou envie a foto pelo painel, que é mais fácil).

### Tarefas comuns
- **Adicionar prato:** insira uma linha nova com a categoria certa. No painel: botão "Adicionar item".
- **Apagar prato:** apague a linha inteira. No painel: ícone da lixeira.
- **Mudar preço/descrição:** é só trocar o texto.
- **Nova seção:** escreva um nome de categoria novo numa linha.
- **Mudar a ordem:** mova as linhas para cima/baixo.

### E a tradução (inglês, espanhol, francês)?
- Os pratos que **já existiam** são traduzidos automaticamente.
- Pratos **novos ou renomeados** aparecem **em português** nos 4 idiomas.
- Para traduzir um prato novo: peça no chat, ex.: *"traduza o prato 'Caldinho de feijão' para inglês, espanhol e francês"*.
  (Quem mexer no código: arquivo `src/data/menu/i18n.ts`, uma linha por prato: `"Nome em PT": ["Inglês", "Espanhol", "Francês"],`.)

### Detalhes fixos
As "bases dos drinks", "adicionais" e "troca de acompanhamento" ficam no código e aparecem pela **categoria**. Se renomear essas categorias, peça no chat para ajustar.

---

## 1B. Editar o cardápio direto no código (sem planilha e sem o chat)

### Antes de tudo: quem manda?
O site segue esta ordem:
1. Se a **aba da planilha tiver itens**, o site mostra **a planilha**.
2. Se a aba estiver **vazia** (ou a planilha estiver fora do ar), o site mostra **o que está no código**.

Então, para o código valer, **apague todas as linhas da aba correspondente na planilha** (deixe a aba existindo, só vazia) — ou simplesmente não use a planilha.
Atenção: salvar pelo painel /admin escreve de novo na planilha, e aí ela volta a mandar.

### Onde fica cada cardápio no código
| O quê | Arquivo |
|---|---|
| Comidas (as 4 casas) | `src/data/menu/foods.ts` |
| Bebidas | `src/data/menu/drinks-fullano.ts` (hoje as 4 casas usam esta mesma lista) |
| Vinhos (Fullano, Golfinho, Seixas) | `src/data/menu/wines.ts`, lista `wines` |
| Vinhos do Ponta de Campina | `src/data/menu/wines.ts`, lista `winesTropical` |
| Couvert, links do Drive, mostrar/esconder vinhos | `src/data/menu/index.ts` |
| Traduções | `src/data/menu/i18n.ts` |

Para editar: no Lovable, abra a aba de código, clique no arquivo, altere e salve. (Ou no GitHub: abra o arquivo, clique no lápis ✏️, altere e clique em "Commit changes".)

### Como uma seção é escrita
```
  { t: "Entradinhas", items: [
    { n: "Bolinho de bacalhau", q: "6 und", d: "Com maionese de limão.", p: 44 },
    { n: "Croquete de costela", q: "6 und", p: 44 },
  ] },
```
- `t:` nome da seção
- `n:` nome do prato · `q:` quantidade (ex.: "200g") · `d:` descrição · `p:` preço (número, **sem** "R$"; centavos com ponto: `39.9`)
- Campos opcionais podem ser deixados de fora (como o `d:` do croquete).

### Tarefas
- **Adicionar prato:** copie uma linha `{ n: ... },` inteira, cole embaixo e troque os valores.
- **Apagar prato:** apague a linha inteira, incluindo o `},` do final.
- **Mudar preço:** troque só o número depois de `p:`.
- **Nova seção:** copie um bloco inteiro, de `{ t: "...", items: [` até `] },`, e cole onde quiser que ela apareça.
- **Ordem:** a ordem no arquivo é a ordem no site.

### Formatos especiais
- **Prato com opções de preço:** `opts: [{ l: "Para 2 pessoas", p: 120 }, { l: "Para 4", p: 220 }]`
- **Escolha sem preço** (ex.: sabor): `choose: "Escolha o sabor", opts: [{ l: "Carne" }, { l: "Queijo" }]`
- **Bebida com dose e garrafa:** `dg: [32, 379]` (dose, garrafa). Use `null` quando não vende: `dg: [null, 549]`.
- **Drinks com base:** `b: [24, 35, 35, 39, 45]`: um preço para cada base listada em `bases:`, na mesma ordem.
- **Vinho:** `{ n: "NOME", o: "(REGIÃO, PAÍS)", f: BR, h: "pratos que harmonizam.", p: 159 }`. O `f:` é a bandeira: `BR`, `FR`, `CL`, `AR`, `PT` ou `IT`.

### Bebidas diferentes para cada casa (no código)
Hoje todas usam `drinksFullano`. Para separar:
1. Copie o arquivo `drinks-fullano.ts` com outro nome, ex.: `drinks-golfinho.ts`, e troque dentro `drinksFullano` por `drinksGolfinho`.
2. Em `src/data/menu/index.ts`, adicione no topo `import { drinksGolfinho } from "./drinks-golfinho";` e, no bloco `golfinhobar`, troque para `drinks: drinksGolfinho,`.

### Tradução de prato novo (no código)
Em `src/data/menu/i18n.ts`, adicione uma linha com o nome **exatamente igual** ao português:
```
  "Caldinho de feijão": ["Bean broth", "Caldo de frijoles", "Velouté de haricots"],
```
Ordem: inglês, espanhol, francês. Vale também para descrições e nomes de seção. Sem a linha, o texto aparece em português.

### Cuidados para não quebrar
- Toda aspa `"` aberta precisa ser fechada; texto com aspas dentro → use `'` no lugar.
- Não esqueça as vírgulas entre os itens.
- Se o site mostrar erro depois de salvar, desfaça a última mudança (no Lovable, pelo histórico; no GitHub, pelo histórico do arquivo).
- Depois de editar no código, **publique** para ir para o site oficial.

---

## 2. Carta de vinhos do Lovina Ponta de Campina (Tropical)
- A estrutura já está pronta: Espumantes, Brancos, Rosés e Tintos, com um vinho de exemplo em cada.
- Edite pelo painel (aba "Vinhos — Lovina Ponta de Campina") ou pela aba própria na planilha.
- **Ela está escondida dos clientes.** Quando estiver pronta, peça no chat: *"libere a carta de vinhos do Ponta de Campina"*.
  (No código: em `src/data/menu/index.ts`, no bloco `lovinapontadecampina`, troque `wines: false` por `wines: true`.)

---

## 3. Botões da página de cada casa (Cardápios, Como chegar, Reservas…)
Ficam no arquivo `src/data/sites.ts`.

- Fullano, Golfinho, Seixas e Ponta de Campina usam a lista **`common`** (perto do topo). Mudou ali, muda nas quatro.
- O Rancho da Ema tem a própria lista, dentro do bloco `ranchodaema`, em `links:`.

Cada botão é uma linha assim:
```
{ label: "Texto do botão", href: "https://link-aqui" },
```
- **Adicionar botão:** copie uma linha, cole embaixo e troque o texto e o link.
- **Remover:** apague a linha.
- **Trocar link:** troque só o que está entre aspas depois de `href:`.
- **Mudar a ordem:** mova as linhas.
- Especiais: `href: "menu"` abre a escolha de cardápio; `href: "/"` volta para a página do Grupo.
- Links de WhatsApp de Reservas e Eventos ficam no topo do arquivo (`RESERVAS_WA`, `EVENTOS_WA`). Trocar ali muda em todos os botões.
- Redes sociais (TikTok, Instagram, YouTube) e mapa: dentro do bloco de cada casa (`socials`, `map`).

---

## 4. Página inicial

### Adicionar um card novo (ex.: Lovina Turismo)
O jeito mais fácil: peça no chat *"adicione o card do Lovina Turismo com esta foto, esta descrição e este link"* e mande a foto.

Manualmente, em `src/routes/index.tsx`:
1. Suba a foto (formato WebP, leve) — veja o item 5.
2. No topo, adicione: `import cTurismo from "@/assets/card_turismo.webp.asset.json";`
3. Na lista `places`, adicione uma linha:
```
{ name: "Lovina Turismo", slug: "/lovinaturismo", where: "Cidade", rating: 5, reviews: 0, img: cTurismo.url, desc: "Descrição curta." },
```
4. Se ele tiver página própria, ela precisa ser criada (peça no chat: é parecido com as outras casas). Se for um link externo, peça para o card abrir esse link.

### Avaliações (carrossel)
Na lista `reviews` em `src/routes/index.tsx`, cada avaliação é uma linha:
```
{ name: "Nome do cliente", place: "Fullano Praia", avatar: av1.url, text: "Texto da avaliação." },
```
- **Nova avaliação:** copie uma linha e troque os textos. Para foto nova do cliente, suba a imagem (item 5) e importe como as `av1`…`av6`.
- **Velocidade do carrossel:** em `src/styles.css`, procure `60s` em `.marquee` — número maior = mais devagar.
- O carrossel para quando o cliente passa o mouse em cima.

### Perguntas frequentes (FAQ)
Lista `faqs` no mesmo arquivo: `["Pergunta?", "Resposta."],`.

---

## 5. Trocar imagens, logotipos e vídeo
As imagens não ficam dentro do código: ficam num servidor e o código guarda um "ponteiro" (arquivos `.asset.json` em `src/assets/`).

**Jeito fácil:** mande a imagem nova aqui no chat e diga o que substituir (*"troque o logo do Golfinho por este"*). Prefira imagens leves (até ~200 KB, idealmente WebP).

Onde cada coisa está:
| O quê | Arquivo |
|---|---|
| Vídeo do início | `src/assets/hero.mp4.asset.json` (usado em `src/routes/index.tsx`) |
| Fotos dos cards da página inicial | `src/assets/card_*.webp.asset.json` |
| Logotipos das casas | `src/assets/logo_*.svg.asset.json`, `rancho_logo.webp.asset.json` (ligados em `src/data/sites.ts`) |
| Fotos dos clientes nas avaliações | `src/assets/av1…av6.webp.asset.json` |
| Fotos ilustrativas dos pratos | `src/assets/dishes/` (escolhidas pelo nome do prato em `src/data/menu/photos.ts`) |
| Música do Rancho da Ema | `src/assets/rancho_musica.mp3.asset.json` |

Fotos reais de pratos: envie pelo painel /admin (fica no lugar da ilustrativa).

---

## 6. Música do Rancho da Ema
- Só toca na página do Rancho da Ema.
- Na **primeira visita** aparece a tela "Viva a experiência real do Rancho da Ema!" com "Entrar com música" ou "Entrar sem música".
- Nas visitas seguintes tenta tocar sozinha em volume baixo (alguns celulares bloqueiam: aí o cliente aperta play).
- Há um player no canto inferior direito (tocar/pausar e silenciar).
- **Volume:** em `src/components/site/RanchoMusic.tsx`, `const VOLUME = 0.3;` (0 = mudo, 1 = máximo).
- **Trocar música:** mande o novo MP3 no chat.

---

## 7. Depois de mexer no código
1. Confira no preview se ficou certo.
2. Clique em **Publicar** para ir para o site oficial.

Mudanças na planilha ou no painel **não** precisam de publicação.
