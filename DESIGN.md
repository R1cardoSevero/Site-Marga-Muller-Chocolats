---
name: Marga Muller Chocolats
description: Ateliê de chocolates feitos à mão — creme, cacau e um fio de dourado.
colors:
  cacau-50: "#f8f3f0"
  cacau-100: "#eee2db"
  cacau-200: "#dcc3b5"
  cacau-300: "#c29d88"
  cacau-400: "#a3755d"
  cacau-500: "#865841"
  cacau-600: "#6c4332"
  cacau-700: "#533327"
  cacau-800: "#3d251c"
  cacau-900: "#2a1912"
  cacau-950: "#1a0f0a"
  dourado: "#b8893b"
  dourado-escuro: "#96702f"
  creme: "#fbf6f0"
  borda: "#e8dcd3"
  branco: "#ffffff"
  nota-amargo: "#3b2218"
  nota-cafe: "#6f4a2e"
  nota-leite: "#a86f3d"
  nota-branco: "#e2ae2a"
  nota-fruta: "#c4473f"
typography:
  display:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "3.75rem"
    fontWeight: 400
    lineHeight: 1.25
  headline:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "3rem"
    fontWeight: 400
    lineHeight: 1.1
  title:
    fontFamily: "Playfair Display, Georgia, serif"
    fontSize: "1.3125rem"
    fontWeight: 500
    lineHeight: 1.25
  body:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  body-sm:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.33
    letterSpacing: "0.3em"
  price:
    fontFamily: "Inter, system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 700
    lineHeight: 1.4
    fontFeature: "\"tnum\""
rounded:
  checkbox: "0.375rem"
  miniatura: "0.75rem"
  foto: "0.875rem"
  caixa: "1rem"
  card-celular: "1.125rem"
  card: "1.25rem"
  bloco: "1.5rem"
  pilula: "9999px"
spacing:
  card: "0.625rem"
  grade-celular: "0.75rem"
  grade: "1.5rem"
  margem-celular: "1rem"
  margem-tablet: "1.5rem"
  margem-desktop: "2rem"
  filtros: "2rem"
  secao: "5rem"
components:
  button-primary:
    backgroundColor: "{colors.cacau-900}"
    textColor: "{colors.creme}"
    rounded: "{rounded.pilula}"
    height: "2.75rem"
    padding: "0 1.5rem"
  button-primary-hover:
    backgroundColor: "{colors.cacau-800}"
  button-accent:
    backgroundColor: "{colors.dourado}"
    textColor: "{colors.cacau-950}"
    rounded: "{rounded.pilula}"
    height: "3rem"
    padding: "0 2rem"
  button-accent-hover:
    backgroundColor: "{colors.dourado-escuro}"
    textColor: "{colors.creme}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.cacau-900}"
    rounded: "{rounded.pilula}"
    height: "2.75rem"
    padding: "0 1.5rem"
  button-outline-hover:
    backgroundColor: "{colors.cacau-900}"
    textColor: "{colors.creme}"
  button-outline-light:
    backgroundColor: "transparent"
    textColor: "{colors.creme}"
    rounded: "{rounded.pilula}"
  button-outline-light-hover:
    backgroundColor: "{colors.creme}"
    textColor: "{colors.cacau-950}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.cacau-700}"
    rounded: "{rounded.pilula}"
  button-ghost-hover:
    backgroundColor: "{colors.cacau-100}"
  product-card:
    backgroundColor: "{colors.branco}"
    rounded: "{rounded.card}"
    padding: "{spacing.card}"
  product-card-badge:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.cacau-900}"
    rounded: "{rounded.pilula}"
    padding: "0.375rem 0.625rem"
  cart-stepper:
    backgroundColor: "{colors.cacau-100}"
    textColor: "{colors.cacau-950}"
    rounded: "{rounded.pilula}"
    height: "2.75rem"
  cart-stepper-plus:
    backgroundColor: "{colors.cacau-900}"
    textColor: "{colors.creme}"
    rounded: "{rounded.pilula}"
    size: "2.75rem"
  input-search:
    backgroundColor: "{colors.branco}"
    textColor: "{colors.cacau-900}"
    rounded: "{rounded.pilula}"
    height: "2.75rem"
    padding: "0 1rem 0 2.5rem"
  filter-chip:
    backgroundColor: "{colors.cacau-900}"
    textColor: "{colors.creme}"
    rounded: "{rounded.pilula}"
    padding: "0.375rem 0.625rem 0.375rem 0.875rem"
  header:
    backgroundColor: "{colors.creme}"
    height: "5rem"
  page-header:
    backgroundColor: "{colors.cacau-50}"
  toast:
    backgroundColor: "{colors.cacau-950}"
    textColor: "{colors.creme}"
    rounded: "{rounded.caixa}"
  cart-bar:
    backgroundColor: "{colors.cacau-900}"
    textColor: "{colors.creme}"
    rounded: "{rounded.pilula}"
    height: "3.5rem"
---

# Design System: Marga Muller Chocolats

## Overview

**Creative North Star: "O Ateliê da Marga"**

O site é a bancada de alguém que faz chocolate com capricho, não a vitrine de uma marca importada. Fundo creme como papel manteiga, marrons que saem direto da ganache e um fio de dourado fosco que lembra a forminha de papel das trufas. Tudo é quente: não existe cinza neutro, todo tom claro ou escuro puxa para o cacau. O clima é **aconchegante e artesanal**, com a elegância de quem cuida dos detalhes, mas sem pose de luxo.

A interface é macia ao toque. Botões em pílula, cards com cantos generosos, controles redondos do tamanho do polegar. Em repouso, as superfícies são planas e separadas por bordas finas cor de cacau claro. Quando a pessoa passa o mouse, o card sobe um pouco e ganha uma sombra quente, como uma trufa tirada da caixa. O movimento faz parte da personalidade: trufas que flutuam devagar, brilhos dourados, um letreiro que corre sem pressa. É sempre lento, de pouca amplitude, e desliga por completo para quem pede menos movimento.

O que o site recusa: luxo frio de marca importada (preto e dourado brilhante, distância), cara de loja de supermercado (faixas de promoção, vermelho e amarelo, preço gritando) e a aparência de template genérico de loja.

**Key Characteristics:**
- Paleta de uma família só: creme, escala cacau 50–950 e dourado fosco como acento.
- Playfair Display nos nomes e títulos, Inter em todo o resto.
- Pílulas e círculos em tudo que se toca; cantos de 1.25rem nos cards.
- Plano em repouso, sombra quente tingida de cacau só como resposta ou para o que flutua.
- Movimento vivo, mas suave: curva `ease-suave`, laços lentos, respeito total a `prefers-reduced-motion`.
- Celular como tela principal: card vira linha compacta, filtros sobem do rodapé, barra "Ver sacola".

## Colors

Uma paleta quente de uma família só: creme de fundo, cacau do mais claro ao quase preto e um dourado fosco usado com parcimônia.

### Primary
- **Ganache** (cacau-900): a cor de ação. Botão principal, "+" do seletor, chips de filtro ativos, interruptor ligado, barra "Ver sacola". Ao passar o mouse, escurece para o tom de baixo (cacau-800).
- **Ganache Amarga** (cacau-950): o escuro mais profundo. Fundo do topo da página inicial e do rodapé, avisos, nomes de produto e títulos sobre fundo claro, preços.

### Secondary
- **Forminha Dourada** (dourado): o acento. Botão de destaque no topo escuro, "Chocolats" do logo no rodapé, sublinhado do link ativo do menu, pontos do letreiro, contador do carrinho, contador de filtros, brilhos decorativos, ícone de confirmação do aviso, contorno de foco de todos os controles. Ao passar o mouse sobre o botão de destaque, vira **Ouro Velho** (dourado-escuro) com texto creme.

### Tertiary
- **Notas de Sabor** (nota-amargo, nota-cafe, nota-leite, nota-branco, nota-fruta): só existem como a bolinha de 8px dentro do selo do card. A cor vem do texto do selo (amargo/cacau, café, leite, branco, frutas); qualquer outro texto usa o dourado.

### Neutral
- **Papel Manteiga** (creme): fundo da página, do cabeçalho (90% de opacidade com desfoque) e do modal de filtros. Texto sobre fundos escuros.
- **Cacau em Pó** (cacau-50): faixa do cabeçalho das páginas internas (Sobre, Contato, Produtos).
- **Leite com Cacau** (cacau-100 e cacau-200): fundo do seletor − qtd +, da foto vazia, do bloco de presentes; hover de botões fantasma e itens de menu; trilho do interruptor desligado; divisória tracejada do card.
- **Borda** (borda): a linha fina que separa cards, campos, cabeçalho e seções em repouso.
- **Branco** (branco): superfície dos cards, campos e das seções "Como funciona" e "Quem faz cada trufa", um degrau acima do creme.
- **Texto** (cacau-900 no corpo, cacau-700 em textos longos, cacau-600 em descrições, cacau-500 em legendas): toda a hierarquia de texto vive na escala cacau.

### Named Rules
**A Regra do Cacau Sem Cinza.** Nenhum neutro é cinza e nada é preto puro. Texto, bordas, fundos e sombras saem da escala cacau; o escuro máximo é cacau-950.

**A Regra do Fio de Dourado.** O dourado é um fio, não uma superfície. Aparece em pontos pequenos (sublinhado do menu, contador, foco, brilho) e no máximo num botão de destaque por tela, sobre fundo escuro.

**A Regra do Dourado no Escuro.** Como texto, o dourado só vai sobre cacau-800 ou mais escuro (≈5,4:1 sobre cacau-900). Sobre creme ele fica em 2,9:1, e o Ouro Velho em 4,2:1; ambos reprovam para texto pequeno. No cabeçalho claro, o "Chocolats" do logo é cacau-600; o dourado fica para o rodapé escuro.

## Typography

**Display Font:** Playfair Display (com Georgia, serif)
**Body Font:** Inter (com system-ui, sans-serif)

**Character:** Uma serifa de alto contraste, com cara de rótulo escrito com capricho, para os nomes das coisas; uma sem serifa neutra e legível para tudo que se lê de passagem ou se usa. As fontes são carregadas pelo `next/font/google` em `src/app/layout.tsx` e expostas como `font-display` e `font-sans`.

### Hierarchy
- **Display** (400, 2.25rem no celular → 3rem → 3.75rem no computador, entrelinha 1.25): só o título do topo da página inicial.
- **Headline** (400, 2.25rem → 3rem, entrelinha ≈1.1): título de cada página (cabeçalho interno, produto). Os títulos de seção usam o degrau abaixo (1.875rem → 2.25rem) e os títulos de categoria no catálogo vão de 2rem a 2.75rem, com peso 500.
- **Title** (500, 1.0625rem no celular → 1.3125rem, entrelinha 1.25): nome do produto no card. Os cards de categoria usam 1.25rem com peso 400.
- **Body** (400, 1rem, entrelinha 1.5): texto padrão. Textos longos (descrição do produto, Sobre) usam entrelinha 1.625 e no máximo ≈42rem de largura; o texto do topo da página inicial fica em ≈28rem.
- **Body small** (400, 0.875rem, entrelinha 1.43): descrições de card (0.8125rem no celular), navegação, filtros, links de apoio.
- **Label** (500, 0.75rem, espaçamento 0.3em, MAIÚSCULAS): letreiro e o "Chocolats" do logo. Legendas de filtro usam 11px, peso 600, 0.2em. Não há sobretítulo acima de títulos: o título fala sozinho.
- **Price** (700, 1rem no celular → 1.1875rem, algarismos tabulares): preço no card. Na página do produto, 1.5rem e peso 600.

### Named Rules
**A Regra da Serifa nos Nomes.** Playfair só em títulos e nomes (produto, categoria, página, marca). Preço, botão, rótulo, campo e texto corrido são sempre Inter.

**A Regra do Preço Tabular.** Todo número que muda ou se compara (preço, quantidade, total, contadores) usa algarismos tabulares, para não pular de largura.

## Layout

O conteúdo vive num contêiner central de no máximo 72rem (1152px), com margens laterais de 1rem no celular, 1.5rem a partir de 640px e 2rem a partir de 1024px. O cabeçalho é fixo no topo, com 4rem de altura no celular e 5rem a partir de 640px, e ganha uma sombra quente conforme a página rola (só CSS, via `animation-timeline: scroll()`).

As seções da página inicial se alternam entre creme e branco, separadas por uma borda fina, com 5rem de respiro vertical (3.5rem no celular). Ordem: topo, letreiro, "Escolhas da Marga" (destaques logo no começo, para o primeiro produto aparecer cedo no celular), "Como funciona" (três passos numerados ligados por uma linha tracejada), "O que sai do ateliê" (categorias em lista de cardápio, com miniatura e divisória tracejada), "Quem faz cada trufa" (lugar da foto da Marga) e o bloco de presentes, que termina com a porta para eventos e empresas. O topo e o rodapé são blocos escuros (cacau-950) que emolduram a página; o letreiro (cacau-900) faz a ponte entre o topo e o conteúdo.

Grades de produto: uma coluna no celular (cards em linha compacta, 0.75rem entre eles), duas a partir de 640px (1.5rem) e quatro (página inicial) ou três (catálogo, ao lado da coluna de filtros de 15rem) a partir de 1024px. No catálogo, os filtros ficam numa coluna fixa no computador e num modal que sobe do rodapé no celular e no tablet. A barra de ordenação e o total ficam presos abaixo do cabeçalho no celular.

No celular, uma barra "Ver sacola" em pílula aparece no rodapé quando o carrinho muda; o rodapé, os avisos e a flecha de voltar ao topo sobem para não ficar atrás dela. Em todo o site, nada passa da largura da tela.

## Elevation & Depth

Um sistema híbrido: plano em repouso, com profundidade por tom (creme → branco → cacau-100) e bordas finas, e sombras quentes que aparecem só como resposta ao gesto ou para o que flutua sobre a página. As sombras são tingidas de cacau, nunca de cinza; a única exceção hoje é a sombra mínima do selo.

### Shadow Vocabulary
- **Trufa erguida** (`box-shadow: 0 20px 25px -5px rgb(42 25 18 / 0.1), 0 8px 10px -6px rgb(42 25 18 / 0.1)`): hover de cards de produto, categoria e contato, junto com um deslocamento de 4px para cima.
- **Cabeçalho rolado** (`box-shadow: 0 12px 30px -20px color-mix(in oklab, #1a0f0a 50%, transparent)`): surge nos primeiros 6rem de rolagem.
- **Flutuante** (`box-shadow: 0 25px 50px -12px rgb(26 15 10 / 0.3)`): aviso, barra "Ver sacola" e modal, o que fica por cima da página.
- **Selecionado** (`box-shadow: 0 4px 6px -1px rgb(42 25 18 / 0.2), 0 2px 4px -2px rgb(42 25 18 / 0.2)`): opção de ordenação escolhida no modal.
- **Selo** (`box-shadow: 0 1px 3px rgb(0 0 0 / 0.1)`): selo branco sobre a foto, para destacá-lo de fotos claras.

### Named Rules
**A Regra do Repouso Plano.** Em repouso, superfícies claras não têm sombra: só borda. A sombra aparece quando algo é tocado, levantado ou paira sobre a página.

## Shapes

A linguagem das formas é macia e redonda. Tudo que se toca é pílula ou círculo (botões, chips, campo de busca, seletor de ordenação, seletor − qtd +, ícones do cabeçalho, a barra da sacola). Os recipientes têm cantos grandes, mas nunca viram pílula: 1.25rem nos cards de produto (1.125rem no celular), 1rem nos cards de categoria, contato e avisos, 1.5rem nos blocos grandes (modal, chamada de presentes, catálogo vazio). A foto dentro do card usa um canto menor (0.875rem, 0.75rem no celular) para acompanhar a curva de fora.

Detalhes recorrentes: a divisória tracejada no card (borda tracejada cacau-200 entre texto e preço, como um cartão de receita), a bolinha de cor do selo e a ilustração de trufa numa forminha de papel dourado plissada, que ocupa o lugar das fotos enquanto não há fotos reais.

### Named Rules
**A Regra da Pílula.** Se o dedo toca, é redondo. Se guarda conteúdo, tem canto grande, mas não é pílula.

## Components

### Buttons
Macios, de peso médio, com resposta física.
- **Shape:** pílula (9999px). Alturas de 2.25rem (pequeno), 2.75rem (médio) e 3rem (grande).
- **Primary:** Ganache com texto creme, Inter 500 em 0.875rem (1rem no grande), 1.5rem de margem lateral (2rem no grande).
- **Hover / Focus:** escurece um degrau em 200ms com `ease-suave`; ao pressionar, encolhe para 97%. Foco com contorno dourado de 2px afastado 2px. Desativado: 50% de opacidade.
- **Accent:** Forminha Dourada com texto cacau-950; no hover, Ouro Velho com texto creme. Só sobre fundo escuro (topo da página inicial).
- **Outline:** borda e texto Ganache, que se enche de Ganache no hover. **Outline light:** a mesma ideia em creme, para fundo escuro.
- **Ghost:** texto cacau-700, fundo cacau-100 no hover (ex.: "Limpar" no modal).

### Chips
- **Filtros ativos:** pílula Ganache com texto creme e um "×" a 70% de opacidade; aparecem com uma animação de crescer e somem ao toque.
- **Opções de ordenação (modal):** pílulas em grade de duas colunas; a escolhida fica Ganache com sombra "Selecionado", as outras brancas com borda.
- **Contadores:** círculo dourado de 1.25rem com texto cacau-950 em 11px (carrinho no cabeçalho, filtros ativos).

### Cards / Containers
- **Corner Style:** 1.25rem (cards de produto), 1rem (categoria, contato), 1.5rem (blocos).
- **Background:** branco sobre o creme da página.
- **Shadow Strategy:** plano em repouso; "Trufa erguida" no hover (ver Elevation & Depth).
- **Border:** 1px na cor borda, que escurece para cacau-200/cacau-300 no hover.
- **Internal Padding:** 0.625rem no card de produto; 1.5rem nos cards de categoria e contato.

### Inputs / Fields
- **Busca:** pílula branca de 2.75rem com borda fina, lupa cacau-400 à esquerda e texto de 16px no celular (para o iPhone não dar zoom) e 14px no computador. No hover a borda escurece; no foco, borda cacau-400 e anel dourado a 40%.
- **Select (ordenar):** pílula branca de 2.5rem com seta desenhada; foco com contorno dourado.
- **Checkbox:** quadrado de 1.25rem com canto de 0.375rem; marcado, fica Ganache com um tique creme que cresce.
- **Interruptor:** trilho de 2.75rem × 1.5rem, cacau-200 desligado e Ganache ligado, com bolinha branca que desliza em 300ms.
- **Faixa de preço:** duas alças creme de 1.5rem com borda Ganache e sombra leve; crescem 12% ao arrastar.

### Navigation
- **Cabeçalho:** logo em duas linhas ("Marga Muller" em Playfair, "Chocolats" em rótulo espaçado), links em Inter 0.875rem cacau-600 que ficam cacau-950 no hover e na página atual. Fundo creme a 90% com desfoque.
- **Celular:** ícone de menu com três traços que viram um "×"; menu em lista com itens de 0.5rem de canto e hover cacau-100. O ícone da sacola é um círculo de 2.5rem com contador dourado.
- **Rodapé:** bloco cacau-950 com logo, navegação e contatos em cacau-200, que clareiam para creme no hover.

### Card de Trufa (assinatura)
O card de produto segue o design "Cards de Trufas" aprovado no canvas do claude.ai. A partir de 640px é vertical: foto quadrada com selo (pílula branca, bolinha da nota de sabor, texto 12px em 600), nome em Playfair, descrição curta, divisória tracejada, preço tabular com "por unidade" embaixo e o botão "Adicionar". No celular vira uma linha compacta: foto de 6.5rem à esquerda, sem selo, e o "+" redondo. O link do nome cobre o card inteiro; o botão fica por cima. No hover, a foto cresce 5% em 700ms e a ilustração de trufa sobe e gira de leve.

Em card estreito (o card é um container; abaixo de 18rem, como na grade de 4 colunas da home e de 3 do catálogo), preço e botão se empilham e o botão ocupa a largura toda, para nada quebrar de linha nem o card mudar de altura ao adicionar.

O botão "Adicionar" (Ganache, 2.75rem) vira o seletor − qtd + (pílula cacau-100 com "−" claro e "+" Ganache) já no primeiro toque, e uma bolinha voa até a sacola. O carrinho reaproveita o mesmo card, com o seletor de quantidade e a lixeira no canto.

### Avisos e barra da sacola
- **Aviso:** caixa cacau-950 de 1rem de canto, com um círculo dourado onde o tique se desenha. Entra subindo e crescendo de 96% para 100% em 450ms e sai em 200ms.
- **Barra "Ver sacola" (celular):** pílula Ganache de 3.5rem no rodapé com ícone, número de itens e subtotal tabular. Aparece quando o carrinho muda e some depois de 7 segundos.

### Fotos (quando chegarem as reais)
Uma linguagem só: até haver fotos reais de todos os produtos, todos usam a ilustração da trufa (fotos de banco ou de teste misturadas com o desenho confundem quem compra). As fotos reais seguem a mesma direção: fundo creme ou madeira clara, luz quente e lateral (de janela), poucas peças por foto e de perto, a forminha de papel aparecendo, mãos da Marga quando fizer sentido. Enquadramento quadrado, com o produto no centro e respiro em volta, para caber no card. Nada de fundo preto, brilho metálico ou cenário de estúdio frio. A foto da Marga vai no lugar reservado em "Quem faz cada trufa" (home) e na página Sobre.

### Movimento decorativo
Trufas que flutuam 0.75rem em ciclos de 6.5 a 8.5s, brilho dourado que pulsa a cada 6s, faíscas que cintilam a cada 3s, letreiro que leva 45s para dar a volta (e pausa no hover e ao tocar), conteúdo que surge ao rolar (sobe 1.5rem em 800ms, com atraso escalonado de 70 a 120ms) e troca de página com a foto do produto "crescendo" do card. Tudo usa `ease-suave` (`cubic-bezier(0.22, 1, 0.36, 1)`) e é desligado pela regra global de `prefers-reduced-motion`.

## Do's and Don'ts

### Do:
- **Do** usar só os tokens de `globals.css` (`@theme`). Nada de hex solto nos componentes.
- **Do** manter o dourado como fio: no máximo um botão dourado por tela, sempre sobre cacau-800 ou mais escuro, e pontos pequenos no resto.
- **Do** usar cacau-500 ou mais escuro para qualquer texto pequeno sobre fundo claro; cacau-400 fica para ícones, marcadores de campo e números secundários.
- **Do** deixar superfícies planas em repouso (borda 1px na cor borda) e reservar a sombra quente tingida de cacau para hover e elementos flutuantes.
- **Do** fazer todo controle de compra (adicionar, − / +, busca) com pelo menos 44px (2.75rem) de altura.
- **Do** manter o movimento lento e pequeno (laços de 3s ou mais, deslocamento de até 0.75rem) com `ease-suave`, e conferir que ele some com `prefers-reduced-motion`.
- **Do** desenhar primeiro para o celular: card em linha compacta, filtros subindo do rodapé, barra "Ver sacola".
- **Do** usar a ilustração da trufa na forminha dourada enquanto não houver fotos reais.
- **Do** desenhar ícones em SVG (`src/components/ui/icons.tsx`), nunca caracteres como "→" ou "✦".

### Don't:
- **Don't** usar preto puro, cinza neutro ou dourado metálico com gradiente e brilho: isso é o luxo frio de marca importada que o site recusa.
- **Don't** usar vermelho e amarelo de promoção, faixas de "oferta" ou preço gritando como num supermercado. O nota-fruta (#c4473f) só existe na bolinha do selo.
- **Don't** cair na cara de template genérico de loja: carrossel de banners, estrelas de avaliação, contador vermelho no carrinho, ícones de pacote pronto.
- **Don't** usar dourado como texto sobre creme, cacau-50 ou branco (2,9:1 sobre creme).
- **Don't** usar Playfair em preço, botão, rótulo ou campo.
- **Don't** usar fotos de banco de imagens no lugar das fotos reais dos produtos.
- **Don't** criar movimento rápido, de quique ou elástico: a curva da casa é `ease-suave`, que desacelera devagar.
