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

Site de vendas da Marga Muller Chocolats: trufas, mini trufas e docinhos gourmet vendidos por cento (para festas e encomendas), cone casadinho, barra de chocolate e presentes. O cliente vê o catálogo, monta o carrinho e faz o pedido para receber em casa ou retirar. Sucesso é o cliente encontrar o que quer (para si ou para presentear) e concluir o pedido sem precisar de ajuda; pedidos de eventos e empresas chegam pelos canais de contato.

## Positioning

Tudo é feito à mão por uma pessoa de verdade, em pequena produção. Uma marca de trufas industrial ou de revenda não pode dizer isso com verdade.

Quem faz é a Marga (confirmado pelo dono em 2026-12-15). Em aberto: a história da marca, a foto da Marga e qualquer afirmação sobre ingredientes ou origem do chocolate.

## Operating Context

- Entrega local e retirada. Não há envio para outras cidades; o site não deve prometer isso.
- Compra de presente: o cliente escolhe pensando em outra pessoa e na ocasião, muitas vezes com data marcada.
- Eventos e empresas: o caminho hoje é o contato direto (a página Contato fala em "encomendas especiais ou pedidos para eventos").
- Quem cuida do catálogo edita produtos, preços e selos pelo painel do Supabase e envia as fotos com `pnpm fotos`. As mudanças aparecem no site em 1 a 2 minutos, sem deploy.
- Datas comemorativas: no painel da loja (`/admin`, com login), a Marga liga uma data (Páscoa, Dia das Mães, Dia dos Namorados, Dia do Chocolate, Dia dos Pais, Dia das Crianças ou Natal) à mão ou agenda um período. Com a data no ar, o site ganha os enfeites e os bichinhos animados dela (no Natal, Papai Noel no trenó, boneco de neve, neve caindo no topo da página inicial e neve acumulada em cima dos cards e botões), uma faixa no alto e, na página inicial, uma seção especial com os produtos que ela escolher. Uma data por vez.

## Capabilities and Constraints

- Catálogo real com quatro categorias (Trufas, Docinhos gourmet, Cones e barras, Presentes); trufas e docinhos por cento, com os preços do cardápio da Marga (nov/2026); preços de cone, barra e presentes ainda a confirmar com ela; filtros em `/produtos`, página de cada produto, destaques na página inicial e selo opcional no card (`products.badge`).
- O carrinho fica só no navegador (localStorage). O pedido vai pelo **WhatsApp**: a pessoa escolhe entrega (com endereço; o CEP preenche rua, bairro e cidade) ou retirada em mãos, e o botão abre o WhatsApp de quem vende com a lista, as quantidades, os valores e o total. Não há pagamento no site: entrega, horário e pagamento (Pix) são combinados na conversa. O número configurado hoje é de teste.
- O celular é tela principal: lista compacta de cards e barra "Ver sacola".
- Todo o texto é em português do Brasil, com preços em reais (guardados em centavos).
- Painel `/admin` (login só para administradores): datas comemorativas. Produtos e preços ainda se editam no Supabase.
- Ainda não decidido: pagamento no site (Pix sem taxa gerado pelo site ou empresa de pagamento com taxa; por ora o Pix é combinado no WhatsApp), área e prazo de entrega, local e horário de retirada, fluxo próprio para eventos e empresas, domínio e hospedagem.

## Brand Commitments

- Nome: **Marga Muller Chocolats**.
- Cards de produto: segue o design "Cards de Trufas", aprovado num canvas no claude.ai (detalhes no `CLAUDE.md`).
- O texto atual do site ("feito à mão", "pequenas fornadas", "com carinho em cada detalhe") combina com o posicionamento, mas o tom de voz ainda não foi confirmado como regra.

## Evidence on Hand

- Catálogo: os 16 produtos de `prisma/seed-data.ts` são **exemplos inventados**. Nomes, descrições e preços são provisórios e não podem ser apresentados como reais.
- Fotos: nenhuma foto real dos produtos ainda. As fotos de teste do Unsplash foram tiradas do site em 2026-12-15 (continuam no bucket; nomes em `fotos/.fotos-de-teste.json`). Todos os produtos mostram a ilustração `TruffleArt` até chegarem as fotos reais (`pnpm fotos`).
- Contatos: WhatsApp, Instagram e e-mail estão vazios em `src/config/site.ts`; o site esconde o que estiver vazio.
- Página Sobre: só o que é fato (a Marga faz tudo à mão, em pequenas fornadas) e "Em breve, a Marga conta aqui como tudo começou."; a história e a foto ainda faltam.
- Não existem depoimentos, avaliações, números de vendas, imprensa nem certificações. Não inventar nada disso.
- "Ingredientes selecionados" e "chocolate de verdade" foram tirados do site (não confirmados). As descrições das categorias no banco ainda são de exemplo (ex.: "chocolate nobre").

## Product Principles

1. **A pessoa por trás é a prova.** O diferencial é o feito à mão por alguém real. Mostrar isso com fatos e fotos reais quando existirem; nunca com fotos de banco de imagens ou promessas genéricas.
2. **Mimo e presente no mesmo caminho.** Quem compra para si e quem presenteia usam o mesmo catálogo; caixas e presentes não são um canto escondido.
3. **Perto e combinado.** Entrega local e retirada: deixar claros a área, o prazo e como combinar, e não prometer o que a operação não faz.
4. **Pedido grande tem porta própria.** Eventos e empresas precisam de um caminho visível até o contato, mesmo enquanto não houver um fluxo próprio.
5. **Nada inventado.** Preços, produtos, história, depoimentos e ingredientes são reais ou ficam marcados como provisórios.
