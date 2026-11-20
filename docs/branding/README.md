# Identidade visual da Naturê

Guia de marca do projeto Naturê: o que usar, onde usar e por quê. Serve de referência rápida para quem for criar uma tela, um material ou uma peça nova para o produto.

## Conceito

Botânica editorial: papel creme, verde sálvia profundo e um acento de terracota, como uma marca de cosméticos naturais que também parece uma revista bem cuidada. A serifa nos títulos dá o tom editorial e elegante. As formas arredondadas (pílulas, cantos generosos) trazem o lado acolhedor e pessoal do atendimento da Rose.

---

## Logo

| Versão | Uso | Arquivo |
|---|---|---|
| Verde | Fundo claro (creme, branco, sálvia clara) | [`public/logo/logo-nature-verde.svg`](../../public/logo/logo-nature-verde.svg) |
| Creme | Fundo escuro (sálvia, grafite) | [`public/logo/logo-nature-creme.svg`](../../public/logo/logo-nature-creme.svg) |
| Ícone (folha) | Favicon e espaços pequenos | [`app/icon.svg`](../../app/icon.svg) |

<img src="../../public/logo/logo-nature-verde.svg" width="220" alt="Logo Naturê verde, para fundo claro"> &nbsp;&nbsp; <img src="../../public/logo/logo-nature-creme.svg" width="220" alt="Logo Naturê creme, para fundo escuro">

A marca é o wordmark "Nature" em serifa de peso forte, com uma pequena folha terracota sobre o último "e", que funciona como acento e também vira o ícone sozinho (favicon: folha terracota sobre fundo creme, cantos arredondados).

**Regras de uso**
- Tamanho mínimo: 80px de largura. Abaixo disso a folha perde nitidez.
- Não distorcer, inclinar nem recolorir fora das duas versões acima.
- Verde sobre fundo claro; creme sobre fundo escuro. Nunca verde sobre escuro nem creme sobre claro (perde contraste).
- Manter uma área de respiro ao redor equivalente à altura da folha.

---

## Cores

Cada cor tem um papel definido; usar sempre pelo papel, nunca "porque ficou bonito" em outro contexto. Os nomes em `token` são os tokens já disponíveis em `app/globals.css` (`@theme`), prontos como classes do Tailwind (`bg-salvia`, `text-terracota-texto` etc.).

<img src="paleta.svg" width="100%" alt="Paleta de cores da Naturê">

| Amostra | Cor | Código | Papel | Token | Por quê |
|---|---|---|---|---|---|
| <img src="swatches/FAF6F0.svg" width="48" height="24" alt="FAF6F0"> | Creme | `#FAF6F0` | Fundo principal | `creme` | Fundo principal do site inteiro; papel quente, nunca branco puro, para reforçar o lado natural da marca. |
| <img src="swatches/F1E4D3.svg" width="48" height="24" alt="F1E4D3"> | Areia | `#F1E4D3` | Superfície neutra quente | `areia` | Superfície neutra quente para destacar um bloco (ex.: cartão de produto) sem recorrer a uma cor de marca. |
| <img src="swatches/DDE6D3.svg" width="48" height="24" alt="DDE6D3"> | Sálvia clara | `#DDE6D3` | Superfície suave | `salvia-clara` | Fundo suave em tom de marca, para seções e chips de status "hoje". |
| <img src="swatches/E4EBDD.svg" width="48" height="24" alt="E4EBDD"> | Sálvia clara 2 | `#E4EBDD` | Superfície suave | `salvia-clara-2` | Variante ainda mais clara da sálvia, para hover e fundos secundários. |
| <img src="swatches/C5D3BB.svg" width="48" height="24" alt="C5D3BB"> | Sálvia clara 3 | `#C5D3BB` | Superfície suave | `salvia-clara-3` | Variante intermediária, usada em barra de rolagem e anéis de foco sobre fundo escuro. |
| <img src="swatches/1F2A24.svg" width="48" height="24" alt="1F2A24"> | Grafite verde | `#1F2A24` | Texto principal | `foreground` | Texto principal: quase preto, mas com um fundo verde, nunca cinza puro. |
| <img src="swatches/4A5650.svg" width="48" height="24" alt="4A5650"> | Cinza verde | `#4A5650` | Texto secundário | `texto-secundario` | Texto de apoio (descrições, legendas), um degrau abaixo do texto principal. |
| <img src="swatches/2F4A3A.svg" width="48" height="24" alt="2F4A3A"> | Sálvia | `#2F4A3A` | Primária (texto de destaque, botões, menu) | `salvia` | Texto de destaque, títulos e links sobre fundo claro; também a cor "de marca" por excelência. |
| <img src="swatches/C8734F.svg" width="48" height="24" alt="C8734F"> | Terracota | `#C8734F` | Acento | `terracota` | Único acento quente da marca: usado com moderação, no detalhe da logo e em realces pontuais. |
| <img src="swatches/A9502F.svg" width="48" height="24" alt="A9502F"> | Terracota texto | `#A9502F` | Texto de acento sobre fundo claro | `terracota-texto` | Versão mais escura do terracota, com contraste suficiente para texto sobre fundo claro. |
| <img src="swatches/E2D6C4.svg" width="48" height="24" alt="E2D6C4"> | Borda quente | `#E2D6C4` | Bordas | `borda` | Única cor de borda do sistema, mais quente que um cinza neutro, para combinar com o papel creme. |
| <img src="swatches/F3D9CB.svg" width="48" height="24" alt="F3D9CB"> | Argila | `#F3D9CB` | Atrasos e alertas suaves | `argila` | Fundo de alerta suave (cliente atrasada): chama atenção sem usar vermelho, que ficaria agressivo demais para o tom da marca. |
| <img src="swatches/7A3A20.svg" width="48" height="24" alt="7A3A20"> | Argila texto | `#7A3A20` | Texto sobre a cor argila | `argila-texto` | Texto sobre o fundo argila, com contraste suficiente. |
| <img src="swatches/F0DDAA.svg" width="48" height="24" alt="F0DDAA"> | Ocre | `#F0DDAA` | Destaques e "nesta semana" | `ocre` | Fundo de destaque para "nesta semana": mais neutro que o alerta, mas ainda assim chama o olho. |
| <img src="swatches/4A3F12.svg" width="48" height="24" alt="4A3F12"> | Ocre texto | `#4A3F12` | Texto sobre a cor ocre | `ocre-texto` | Texto sobre o fundo ocre, com contraste suficiente. |
| <img src="swatches/EFE8DC.svg" width="48" height="24" alt="EFE8DC"> | Neutro | `#EFE8DC` | Sem lembrete | `neutro` | Fundo para "sem lembrete": o estado sem urgência nenhuma, por isso quase imperceptível. |
| <img src="swatches/B3392B.svg" width="48" height="24" alt="B3392B"> | Perigo | `#B3392B` | Ações de exclusão | `perigo` | Único vermelho do sistema, reservado só para excluir cliente ou pedido. |
| <img src="swatches/FBE9E4.svg" width="48" height="24" alt="FBE9E4"> | Perigo claro | `#FBE9E4` | Fundo da confirmação de exclusão | `perigo-claro` | Fundo da confirmação de exclusão, mesmo tom de perigo, só que suave. |

---

## Tipografia

- **Fraunces** (serifada): todos os títulos e os números de destaque dos cartões de resumo. Pesos 400 (títulos longos) e 500 (números e títulos curtos), com rastreamento levemente negativo.
- **DM Sans** (grotesca): todo o resto, texto corrido, rótulos, campos e botões. Pesos 400 (texto) e 500 (botões, rótulos e ênfases).

### Escala de tamanhos

| Papel | Desktop | Mobile |
|---|---|---|
| Título de destaque (hero, painel) | 56–60px | 36–42px |
| Título de seção/cartão | 32–42px | 26–34px |
| Texto padrão | 15–16px | 15–16px |
| Texto secundário | 13–15px | 13–15px |
| Rótulo (chip, maiúsculas, tracking 0,08em) | 12–13px | 12–13px |

Os títulos usam `leading-none` ou próximo disso e rastreamento levemente negativo (`tracking-tight` ou um valor próximo), para a serifa parecer compacta e editorial em vez de solta.

---

## Componentes

- **Raio dos cantos:** cards grandes em 32px (`rounded-4xl`); botões e chips sempre em pílula (raio total).
- **Altura dos botões:** 44px nos secundários, até 56px nos principais (ex.: botão de login, "Salvar pedido").
- **Bordas:** sempre a cor `borda` (`#E2D6C4`), espessura padrão de 1px a 1,5px.
- **Espaçamento:** gaps de 12px a 20px entre itens relacionados (cartões de uma lista, campos de um formulário); 32px a 48px entre blocos/seções.
- **Cursor e foco:** cursor de clique em todo elemento interativo; foco visível com anel na cor `salvia`, nunca o azul padrão do navegador.

---

## Estados do painel

| Situação | Cor de fundo | Quando aparece |
|---|---|---|
| Atrasada | <img src="swatches/F3D9CB.svg" width="48" height="24" alt="F3D9CB"> `argila` `#F3D9CB` | A data do lembrete já passou. |
| Hoje | <img src="swatches/DDE6D3.svg" width="48" height="24" alt="DDE6D3"> `salvia-clara` `#DDE6D3` | A data do lembrete é hoje. |
| Nesta semana | <img src="swatches/F0DDAA.svg" width="48" height="24" alt="F0DDAA"> `ocre` `#F0DDAA` | De amanhã até hoje + 7 dias. |
| Sem lembrete | <img src="swatches/EFE8DC.svg" width="48" height="24" alt="EFE8DC"> `neutro` `#EFE8DC` | Nenhum lembrete pendente para a cliente. |

---

[Voltar ao README principal](../../README.md)
