# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Três públicos, todos confirmados:

- **Quem compra para si**: um mimo para a própria pessoa ou para a família; tende a voltar e comprar de novo.
- **Quem compra para presentear**: aniversários, datas comemorativas, agradecimentos. O chocolate é o presente.
- **Eventos e empresas**: casamentos, festas, brindes corporativos. São pedidos maiores, feitos sob encomenda.

Em aberto: a cidade ou região atendida e qual desses públicos pesa mais nas vendas.

## Product Purpose

Site de vendas da Marga Muller Chocolats: trufas, bombons, barras e caixas para presente. O cliente vê o catálogo, monta o carrinho e faz o pedido para receber em casa ou retirar. Sucesso é o cliente encontrar o que quer (para si ou para presentear) e concluir o pedido sem precisar de ajuda; pedidos de eventos e empresas chegam pelos canais de contato.

## Positioning

Tudo é feito à mão por uma pessoa de verdade, em pequena produção. Uma marca de trufas industrial ou de revenda não pode dizer isso com verdade.

Em aberto: quem faz (a Marga, a família), a história da marca e qualquer afirmação sobre ingredientes ou origem do chocolate. A página Sobre ainda tem texto provisório.

## Operating Context

- Entrega local e retirada. Não há envio para outras cidades; o site não deve prometer isso.
- Compra de presente: o cliente escolhe pensando em outra pessoa e na ocasião, muitas vezes com data marcada.
- Eventos e empresas: o caminho hoje é o contato direto (a página Contato fala em "encomendas especiais ou pedidos para eventos").
- Quem cuida do catálogo edita produtos, preços e selos pelo painel do Supabase e envia as fotos com `pnpm fotos`. As mudanças aparecem no site em 1 a 2 minutos, sem deploy.

## Capabilities and Constraints

- Catálogo com quatro categorias (Trufas, Bombons, Barras, Presentes), filtros em `/produtos`, página de cada produto, destaques na página inicial e selo opcional no card (`products.badge`).
- O carrinho fica só no navegador (localStorage). Ainda **não há checkout**: o botão "Finalizar pedido (em breve)" está desativado.
- O celular é tela principal: lista compacta de cards e barra "Ver sacola".
- Todo o texto é em português do Brasil, com preços em reais (guardados em centavos).
- Ainda não decidido: forma de pagamento e de fechamento do pedido, área e prazo de entrega, local e horário de retirada, fluxo próprio para eventos e empresas, domínio e hospedagem.

## Brand Commitments

- Nome: **Marga Muller Chocolats**.
- Cards de produto: segue o design "Cards de Trufas", aprovado num canvas no claude.ai (detalhes no `CLAUDE.md`).
- O texto atual do site ("feito à mão", "pequenas fornadas", "com carinho em cada detalhe") combina com o posicionamento, mas o tom de voz ainda não foi confirmado como regra.

## Evidence on Hand

- Catálogo: os 16 produtos de `prisma/seed-data.ts` são **exemplos inventados**. Nomes, descrições e preços são provisórios e não podem ser apresentados como reais.
- Fotos: nenhuma foto real dos produtos ainda. 10 produtos mostram fotos gratuitas do Unsplash enviadas como **teste provisório**, a pedido do dono; elas não são os produtos da loja e devem ser trocadas pelas reais (`pnpm fotos`). Os demais mostram a ilustração `TruffleArt`.
- Contatos: WhatsApp, Instagram e e-mail estão vazios em `src/config/site.ts`; o site esconde o que estiver vazio.
- Página Sobre: texto provisório.
- Não existem depoimentos, avaliações, números de vendas, imprensa nem certificações. Não inventar nada disso.
- Afirmações do texto atual que ninguém confirmou: "ingredientes selecionados" e "chocolate de verdade".

## Product Principles

1. **A pessoa por trás é a prova.** O diferencial é o feito à mão por alguém real. Mostrar isso com fatos e fotos reais quando existirem; nunca com fotos de banco de imagens ou promessas genéricas.
2. **Mimo e presente no mesmo caminho.** Quem compra para si e quem presenteia usam o mesmo catálogo; caixas e presentes não são um canto escondido.
3. **Perto e combinado.** Entrega local e retirada: deixar claros a área, o prazo e como combinar, e não prometer o que a operação não faz.
4. **Pedido grande tem porta própria.** Eventos e empresas precisam de um caminho visível até o contato, mesmo enquanto não houver um fluxo próprio.
5. **Nada inventado.** Preços, produtos, história, depoimentos e ingredientes são reais ou ficam marcados como provisórios.
