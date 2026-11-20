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

Cada cor tem um papel definido; usar sempre pelo papel, nunca "porque ficou bonito" em outro contexto. Os nomes entre crases depois de cada grupo são os tokens já disponíveis em `app/globals.css` (`@theme`), prontos como classes do Tailwind (`bg-salvia`, `text-terracota-texto` etc.).

<img src="paleta.svg" width="100%" alt="Paleta de cores da Naturê">

<table width="100%">
<thead>
<tr><th width="20%">Amostra</th><th width="40%">Cor</th><th width="40%">Código</th></tr>
</thead>
<tbody>
<tr><td colspan="3"><strong>Fundos</strong></td></tr>
<tr><td><img src="swatches/FAF6F0.svg" width="48" height="24" alt="FAF6F0"></td><td>Creme</td><td><code>#FAF6F0</code></td></tr>
<tr><td><img src="swatches/F1E4D3.svg" width="48" height="24" alt="F1E4D3"></td><td>Areia</td><td><code>#F1E4D3</code></td></tr>
<tr><td><img src="swatches/DDE6D3.svg" width="48" height="24" alt="DDE6D3"></td><td>Sálvia clara</td><td><code>#DDE6D3</code></td></tr>
<tr><td><img src="swatches/E4EBDD.svg" width="48" height="24" alt="E4EBDD"></td><td>Sálvia clara 2</td><td><code>#E4EBDD</code></td></tr>
<tr><td><img src="swatches/C5D3BB.svg" width="48" height="24" alt="C5D3BB"></td><td>Sálvia clara 3</td><td><code>#C5D3BB</code></td></tr>
<tr><td colspan="3"><strong>Texto</strong></td></tr>
<tr><td><img src="swatches/1F2A24.svg" width="48" height="24" alt="1F2A24"></td><td>Grafite verde</td><td><code>#1F2A24</code></td></tr>
<tr><td><img src="swatches/4A5650.svg" width="48" height="24" alt="4A5650"></td><td>Cinza verde</td><td><code>#4A5650</code></td></tr>
<tr><td><img src="swatches/2F4A3A.svg" width="48" height="24" alt="2F4A3A"></td><td>Sálvia</td><td><code>#2F4A3A</code></td></tr>
<tr><td colspan="3"><strong>Acentos</strong></td></tr>
<tr><td><img src="swatches/C8734F.svg" width="48" height="24" alt="C8734F"></td><td>Terracota</td><td><code>#C8734F</code></td></tr>
<tr><td><img src="swatches/A9502F.svg" width="48" height="24" alt="A9502F"></td><td>Terracota texto</td><td><code>#A9502F</code></td></tr>
<tr><td colspan="3"><strong>Estados do painel</strong></td></tr>
<tr><td><img src="swatches/F3D9CB.svg" width="48" height="24" alt="F3D9CB"></td><td>Argila</td><td><code>#F3D9CB</code></td></tr>
<tr><td><img src="swatches/7A3A20.svg" width="48" height="24" alt="7A3A20"></td><td>Argila texto</td><td><code>#7A3A20</code></td></tr>
<tr><td><img src="swatches/F0DDAA.svg" width="48" height="24" alt="F0DDAA"></td><td>Ocre</td><td><code>#F0DDAA</code></td></tr>
<tr><td><img src="swatches/4A3F12.svg" width="48" height="24" alt="4A3F12"></td><td>Ocre texto</td><td><code>#4A3F12</code></td></tr>
<tr><td><img src="swatches/EFE8DC.svg" width="48" height="24" alt="EFE8DC"></td><td>Neutro</td><td><code>#EFE8DC</code></td></tr>
<tr><td colspan="3"><strong>Bordas</strong></td></tr>
<tr><td><img src="swatches/E2D6C4.svg" width="48" height="24" alt="E2D6C4"></td><td>Borda quente</td><td><code>#E2D6C4</code></td></tr>
<tr><td colspan="3"><strong>Ações de exclusão</strong></td></tr>
<tr><td><img src="swatches/B3392B.svg" width="48" height="24" alt="B3392B"></td><td>Perigo</td><td><code>#B3392B</code></td></tr>
<tr><td><img src="swatches/FBE9E4.svg" width="48" height="24" alt="FBE9E4"></td><td>Perigo claro</td><td><code>#FBE9E4</code></td></tr>
</tbody>
</table>

**Fundos** — `creme`, `areia`, `salvia-clara`, `salvia-clara-2`, `salvia-clara-3`. Creme é o fundo principal do site inteiro, um papel quente que nunca vira branco puro. Areia destaca um bloco (ex.: cartão de produto) sem recorrer a uma cor de marca. As três sálvias claras são fundos suaves em tom de marca, para seções, chips de status "hoje", hover e barra de rolagem.

**Texto** — `foreground` (grafite verde), `texto-secundario` (cinza verde), `salvia`. O texto principal é quase preto mas com fundo verde, nunca cinza puro; o secundário é um degrau abaixo, para descrições e legendas. Sálvia é o texto de destaque sobre fundo claro, títulos e links.

**Acentos** — `terracota`, `terracota-texto`. Terracota é o único acento quente da marca, usado com moderação no detalhe da logo e em realces pontuais; a versão "texto" é mais escura, com contraste suficiente para texto sobre fundo claro.

**Estados do painel** — `argila`/`argila-texto`, `ocre`/`ocre-texto`, `neutro`. Argila é o alerta suave de cliente atrasada, sem recorrer a vermelho, que ficaria agressivo demais para o tom da marca. Ocre é o destaque mais neutro de "nesta semana". Neutro é o fundo de "sem lembrete", quase imperceptível por ser o estado sem urgência nenhuma.

**Bordas** — `borda`. Única cor de borda do sistema, mais quente que um cinza neutro, para combinar com o papel creme.

**Ações de exclusão** — `perigo`, `perigo-claro`. Único vermelho do sistema, reservado só para excluir cliente ou pedido; a versão clara é o fundo da tela de confirmação.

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
