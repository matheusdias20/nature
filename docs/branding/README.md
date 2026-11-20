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

## Paleta

Cada cor tem um papel definido; usar sempre pelo papel, nunca "porque ficou bonito" em outro contexto. Os nomes entre crases são os tokens já disponíveis em `app/globals.css` (`@theme`), prontos como classes do Tailwind (`bg-salvia`, `text-terracota-texto` etc.).

### Fundos

| Cor | Hex | Token | Por quê |
|---|---|---|---|
| ![#FAF6F0](https://img.shields.io/badge/%20FAF6F0%20-FAF6F0?style=flat-square&labelColor=FAF6F0) Creme | `#FAF6F0` | `creme` | Fundo principal do site inteiro; papel quente, nunca branco puro, para reforçar o lado natural da marca. |
| ![#F1E4D3](https://img.shields.io/badge/%20F1E4D3%20-F1E4D3?style=flat-square&labelColor=F1E4D3) Areia | `#F1E4D3` | `areia` | Superfície neutra quente para destacar um bloco (ex.: cartão de produto) sem recorrer a uma cor de marca. |
| ![#DDE6D3](https://img.shields.io/badge/%20DDE6D3%20-DDE6D3?style=flat-square&labelColor=DDE6D3) Sálvia clara | `#DDE6D3` | `salvia-clara` | Fundo suave em tom de marca, para seções e chips de status "hoje". |
| ![#E4EBDD](https://img.shields.io/badge/%20E4EBDD%20-E4EBDD?style=flat-square&labelColor=E4EBDD) Sálvia clara 2 | `#E4EBDD` | `salvia-clara-2` | Variante ainda mais clara da sálvia, para hover e fundos secundários. |
| ![#C5D3BB](https://img.shields.io/badge/%20C5D3BB%20-C5D3BB?style=flat-square&labelColor=C5D3BB) Sálvia clara 3 | `#C5D3BB` | `salvia-clara-3` | Variante intermediária, usada em barra de rolagem e anéis de foco sobre fundo escuro. |

### Texto

| Cor | Hex | Token | Por quê |
|---|---|---|---|
| ![#1F2A24](https://img.shields.io/badge/%201F2A24%20-1F2A24?style=flat-square&labelColor=1F2A24) Grafite verde | `#1F2A24` | `foreground` | Texto principal: quase preto, mas com um fundo verde, nunca cinza puro. |
| ![#4A5650](https://img.shields.io/badge/%204A5650%20-4A5650?style=flat-square&labelColor=4A5650) Cinza verde | `#4A5650` | `texto-secundario` | Texto de apoio (descrições, legendas), um degrau abaixo do texto principal. |
| ![#2F4A3A](https://img.shields.io/badge/%202F4A3A%20-2F4A3A?style=flat-square&labelColor=2F4A3A) Sálvia | `#2F4A3A` | `salvia` | Texto de destaque, títulos e links sobre fundo claro; também a cor "de marca" por excelência. |

### Acentos

| Cor | Hex | Token | Por quê |
|---|---|---|---|
| ![#C8734F](https://img.shields.io/badge/%20C8734F%20-C8734F?style=flat-square&labelColor=C8734F) Terracota | `#C8734F` | `terracota` | Único acento quente da marca: usado com moderação, no detalhe da logo e em realces pontuais. |
| ![#A9502F](https://img.shields.io/badge/%20A9502F%20-A9502F?style=flat-square&labelColor=A9502F) Terracota texto | `#A9502F` | `terracota-texto` | Versão mais escura do terracota, com contraste suficiente para texto sobre fundo claro. |
| ![#E2D6C4](https://img.shields.io/badge/%20E2D6C4%20-E2D6C4?style=flat-square&labelColor=E2D6C4) Borda quente | `#E2D6C4` | `borda` | Única cor de borda do sistema, mais quente que um cinza neutro, para combinar com o papel creme. |

### Estados

| Cor | Hex | Token | Por quê |
|---|---|---|---|
| ![#F3D9CB](https://img.shields.io/badge/%20F3D9CB%20-F3D9CB?style=flat-square&labelColor=F3D9CB) Argila | `#F3D9CB` | `argila` | Fundo de alerta suave (cliente atrasada): chama atenção sem usar vermelho, que ficaria agressivo demais para o tom da marca. |
| ![#7A3A20](https://img.shields.io/badge/%207A3A20%20-7A3A20?style=flat-square&labelColor=7A3A20) Argila texto | `#7A3A20` | `argila-texto` | Texto sobre o fundo argila, com contraste suficiente. |
| ![#F0DDAA](https://img.shields.io/badge/%20F0DDAA%20-F0DDAA?style=flat-square&labelColor=F0DDAA) Ocre | `#F0DDAA` | `ocre` | Fundo de destaque para "nesta semana": mais neutro que o alerta, mas ainda assim chama o olho. |
| ![#4A3F12](https://img.shields.io/badge/%204A3F12%20-4A3F12?style=flat-square&labelColor=4A3F12) Ocre texto | `#4A3F12` | `ocre-texto` | Texto sobre o fundo ocre, com contraste suficiente. |
| ![#EFE8DC](https://img.shields.io/badge/%20EFE8DC%20-EFE8DC?style=flat-square&labelColor=EFE8DC) Neutro | `#EFE8DC` | `neutro` | Fundo para "sem lembrete": o estado sem urgência nenhuma, por isso quase imperceptível. |
| ![#B3392B](https://img.shields.io/badge/%20B3392B%20-B3392B?style=flat-square&labelColor=B3392B) Perigo | `#B3392B` | `perigo` | Único vermelho do sistema, reservado só para excluir cliente ou pedido. |
| ![#FBE9E4](https://img.shields.io/badge/%20FBE9E4%20-FBE9E4?style=flat-square&labelColor=FBE9E4) Perigo claro | `#FBE9E4` | `perigo-claro` | Fundo da confirmação de exclusão, mesmo tom de perigo, só que suave. |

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
| Atrasada | ![#F3D9CB](https://img.shields.io/badge/%20F3D9CB%20-F3D9CB?style=flat-square&labelColor=F3D9CB) `argila` `#F3D9CB` | A data do lembrete já passou. |
| Hoje | ![#DDE6D3](https://img.shields.io/badge/%20DDE6D3%20-DDE6D3?style=flat-square&labelColor=DDE6D3) `salvia-clara` `#DDE6D3` | A data do lembrete é hoje. |
| Nesta semana | ![#F0DDAA](https://img.shields.io/badge/%20F0DDAA%20-F0DDAA?style=flat-square&labelColor=F0DDAA) `ocre` `#F0DDAA` | De amanhã até hoje + 7 dias. |
| Sem lembrete | ![#EFE8DC](https://img.shields.io/badge/%20EFE8DC%20-EFE8DC?style=flat-square&labelColor=EFE8DC) `neutro` `#EFE8DC` | Nenhum lembrete pendente para a cliente. |

---

[Voltar ao README principal](../../README.md)
