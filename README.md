<div align="center">

# Naturê

**Painel de recompra para consultoras de cosméticos naturais**

Lembra a consultora de quem contatar, quando contatar e o que oferecer, para que nenhuma cliente fique sem repor o produto.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

<img src="docs/prints/01-home.png" width="100%" alt="Página inicial da Naturê">

**Demonstração:** https://nature-ivory.vercel.app/

</div>

---

## Sumário

1. [Sobre o projeto](#sobre-o-projeto)
2. [O que é a Naturê](#o-que-é-a-naturê)
3. [O problema](#o-problema)
4. [Objetivo do sistema](#objetivo-do-sistema)
5. [Funcionalidades](#funcionalidades)
6. [Telas do sistema](#telas-do-sistema)
7. [Como o lembrete de recompra funciona](#como-o-lembrete-de-recompra-funciona)
8. [Mensagens de WhatsApp](#mensagens-de-whatsapp)
9. [Design system](#design-system)
10. [Identidade visual](#identidade-visual)
11. [Stack e arquitetura](#stack-e-arquitetura)
12. [Modelo de dados](#modelo-de-dados)
13. [Segurança e privacidade](#segurança-e-privacidade)
14. [Como rodar localmente](#como-rodar-localmente)
15. [Dados de demonstração](#dados-de-demonstração)
16. [Deploy](#deploy)
17. [Decisões de produto](#decisões-de-produto)
18. [Próximos passos](#próximos-passos)
19. [Como o projeto foi construído](#como-o-projeto-foi-construído)
20. [Autor](#autor)

---

## Sobre o projeto

Este projeto é o MVP desenvolvido para o desafio **"Seis empresas, seis problemas"**, da Kodie Academy, a partir do briefing da empresa fictícia **Naturê**. O objetivo do desafio é entregar um produto funcional e um pitch que mostrem como a tecnologia resolve um problema real de negócio.

> A Naturê, a consultora Rose, as clientes e todos os dados de demonstração são fictícios.

---

## O que é a Naturê

A **Naturê** é uma marca de cosméticos naturais, com fórmulas de origem natural e sem exageros. A venda é feita por uma consultora, a **Rose**, que atende cerca de 70 clientes de forma próxima, principalmente pelo WhatsApp.

Catálogo atual:

| Produto | Prazo de recompra | Preço |
|---|---|---|
| Creme Facial Calêndula | 45 dias | R$ 69,90 |
| Sérum de Camomila | 45 dias | R$ 79,90 |
| Hidratante Corporal Karité | 60 dias | R$ 54,90 |
| Sabonete de Aveia | 30 dias | R$ 24,90 |
| Óleo de Amêndoas | 45 dias | R$ 49,90 |

---

## O problema

Cada produto dura um número de dias. Com cerca de 70 clientes comprando em datas diferentes, a Rose precisa lembrar de quem está perto de acabar o produto para oferecer a recompra na hora certa. Lembrar de cabeça, ou procurar pelas conversas, faz com que algumas clientes sejam contatadas tarde demais e outras nunca sejam contatadas.

---

## Objetivo do sistema

Dar à Rose uma resposta simples para a pergunta que ela faz toda semana: **"quem eu preciso contatar agora?"**

O sistema guarda as clientes e os pedidos, calcula sozinho a data em que cada cliente deve receber um contato de recompra, mostra tudo em um painel organizado por urgência e entrega uma mensagem pronta para a Rose revisar e enviar pelo WhatsApp.

Ao mesmo tempo, a página pública da marca apresenta os produtos e capta novos contatos, que chegam direto ao painel com o consentimento da pessoa registrado.

---

## Funcionalidades

**Área pública**
- Página inicial da marca com produtos, ingredientes, dicas de cuidado e formulário "Quer ser atendida".
- Catálogo de produtos.
- Formulário de contato com aceite de contato (LGPD), proteção contra robôs e limite de reenvio.
- Política de privacidade e termos de uso.

**Área da consultora (restrita, com login)**
- **Painel da semana:** cards de resumo (atrasadas, hoje e nesta semana), lista "Quem contatar" agrupada por urgência e filtros.
- **Mensagem sugerida:** texto pronto em 3 versões, editável, com botão para abrir o WhatsApp já com a mensagem preenchida.
- **Marcar como atendida:** tira a cliente da lista quando o contato foi feito.
- **Clientes:** cadastro, edição, busca por nome ou WhatsApp, abas por situação, histórico de pedidos e exclusão (com os pedidos).
- **Novos contatos do site:** a Rose aceita ou descarta quem pediu atendimento pelo formulário público.
- **Novo pedido:** escolha da cliente e do produto, quantidade e data, com o lembrete de recompra calculado na hora.
- **Recompra automática:** ao registrar um novo pedido do mesmo produto, o lembrete anterior da cliente é marcado como atendido.

---

## Telas do sistema

### Área pública

#### 1. Página inicial (`/`)
Apresenta a marca: destaque com a frase "Natural", faixa de ingredientes em movimento, os produtos mais pedidos com filtro por rosto e corpo, dicas de cuidado e o formulário de contato, com o WhatsApp da consultora no rodapé.

<img src="docs/prints/01-home.png" width="100%" alt="Página inicial">

#### 2. Formulário "Quer ser atendida"
Capta nome, WhatsApp e observação opcional. Exige o aceite do contato, com link para a política de privacidade, e grava o contato como "novo contato" para a Rose avaliar.

<img src="docs/prints/02-formulario-contato.png" width="100%" alt="Formulário de contato">

#### 3. Produtos (`/produtos`)
Catálogo completo, com foto, descrição, prazo de recompra e preço de cada produto.

<img src="docs/prints/03-produtos.png" width="100%" alt="Produtos">

#### 4. Política de privacidade (`/privacidade`) e Termos (`/termos`)
Explicam em linguagem simples quais dados são coletados, para quê, onde ficam guardados, por quanto tempo e como a pessoa exerce seus direitos.

<img src="docs/prints/04-privacidade.png" width="100%" alt="Política de privacidade">

### Área da consultora

#### 5. Login (`/login`)
Entrada com e-mail e senha, com a opção "Manter conectada". Só a consultora tem acesso ao painel.

<img src="docs/prints/05-login.png" width="100%" alt="Login">

#### 6. Painel da semana (`/painel`)
A tela principal da Rose. Três cards mostram quantas clientes estão atrasadas, para hoje e nos próximos 7 dias. Abaixo, a lista "Quem contatar" agrupa as clientes por urgência. Ao escolher uma cliente, o painel da direita mostra a mensagem sugerida, com botões para abrir o WhatsApp, gerar outra versão e marcar como atendida.

<img src="docs/prints/06-painel-semana.png" width="100%" alt="Painel da semana">

#### 7. Clientes (`/painel/clientes`)
Lista de todas as clientes com o último pedido e a situação do lembrete, busca, abas e o painel de detalhe com observações, próximo lembrete e histórico. No topo, o bloco "Novos contatos do site" permite aceitar ou descartar quem veio pelo formulário público.

<img src="docs/prints/07-clientes.png" width="100%" alt="Clientes">

#### 8. Nova cliente e Editar cliente
Formulário para cadastrar ou editar uma cliente, com o aceite de contato. Na edição, também é possível excluir a cliente e o histórico dela, com confirmação.

<img src="docs/prints/08-editar-cliente.png" width="100%" alt="Editar cliente">

#### 9. Novo pedido (`/painel/pedidos/novo`)
Em três etapas (cliente, produto e detalhes), com um painel lateral que mostra, ao vivo, o prazo de recompra, a data em que a cliente voltará ao painel e o resumo com o total. Possui seletor de cliente com busca e calendário próprio.

<img src="docs/prints/09-novo-pedido.png" width="100%" alt="Novo pedido">

#### 10. Pedido salvo
Confirma que o pedido foi registrado e informa quando a cliente aparecerá no painel.

<img src="docs/prints/10-pedido-salvo.png" width="100%" alt="Pedido salvo">

### Versão para celular

<table width="100%">
<tr>
<td width="33%"><img src="docs/prints/11-mobile-home.png" width="100%" alt="Página inicial no celular"><br>Página inicial</td>
<td width="33%"><img src="docs/prints/13-mobile-login.png" width="100%" alt="Login no celular"><br>Login</td>
<td width="33%"><img src="docs/prints/12-mobile-painel.png" width="100%" alt="Painel da consultora no celular"><br>Painel da consultora</td>
</tr>
</table>

---

## Como o lembrete de recompra funciona

1. A Rose registra um pedido com a cliente, o produto, a quantidade e a data.
2. O sistema calcula a **data do lembrete**: `data do pedido + prazo de recompra do produto`.
3. O lembrete fica com a situação **pendente**.
4. A cada abertura, o painel compara a data do lembrete com o dia de hoje (fuso `America/Sao_Paulo`) e classifica:

| Situação | Regra | Cor no sistema |
|---|---|---|
| **Atrasada** | a data do lembrete já passou | <img src="docs/branding/swatches/F3D9CB.svg" width="48" height="24" alt="F3D9CB"> argila |
| **Hoje** | a data do lembrete é hoje | <img src="docs/branding/swatches/DDE6D3.svg" width="48" height="24" alt="DDE6D3"> sálvia clara |
| **Nesta semana** | de amanhã até hoje + 7 dias | <img src="docs/branding/swatches/F0DDAA.svg" width="48" height="24" alt="F0DDAA"> ocre |
| **Sem lembrete** | nenhum lembrete pendente | <img src="docs/branding/swatches/EFE8DC.svg" width="48" height="24" alt="EFE8DC"> neutro |

5. A Rose entra em contato e marca como **atendida**, ou registra um novo pedido do mesmo produto, o que atende o lembrete antigo automaticamente.

Quando a cliente tem mais de um lembrete pendente, o painel mostra o mais próximo, para ela ser contatada uma vez só.

---

## Mensagens de WhatsApp

O painel sugere o texto de abordagem, em 3 versões que se alternam em "Gerar outra versão". O texto usa o primeiro nome da cliente, o produto comprado e, quando faz sentido, o prazo de duração.

A Rose pode editar o texto antes de enviar. O botão "Abrir no WhatsApp" abre a conversa já com a mensagem preenchida e **o envio é sempre manual**: o sistema não envia nada sozinho.

Nesta versão, as mensagens vêm de modelos de texto (`lib/mensagens.ts`). A geração por IA está prevista como evolução (veja [Próximos passos](#próximos-passos)).

---

## Design system

A identidade segue a ideia de **botânica editorial**: papel creme, verde sálvia profundo e um acento terracota, com tipografia serifada elegante nos títulos e formas arredondadas e acolhedoras.

### Logo

Wordmark "Nature" em serifa de peso forte, com uma pequena folha terracota sobre o último "e", que funciona como acento. Há versões em verde, creme e monocromáticas, e o favicon é a folha terracota sobre fundo creme.

### Cores

<img src="docs/branding/paleta.svg" width="100%" alt="Paleta de cores da Naturê">

| Amostra | Cor | Código | Papel |
|---|---|---|---|
| <img src="docs/branding/swatches/FAF6F0.svg" width="48" height="24" alt="FAF6F0"> | Creme | `#FAF6F0` | Fundo principal |
| <img src="docs/branding/swatches/2F4A3A.svg" width="48" height="24" alt="2F4A3A"> | Sálvia | `#2F4A3A` | Primária (texto de destaque, botões, menu) |
| <img src="docs/branding/swatches/C8734F.svg" width="48" height="24" alt="C8734F"> | Terracota | `#C8734F` | Acento |
| <img src="docs/branding/swatches/A9502F.svg" width="48" height="24" alt="A9502F"> | Terracota texto | `#A9502F` | Texto de acento sobre fundo claro |
| <img src="docs/branding/swatches/1F2A24.svg" width="48" height="24" alt="1F2A24"> | Grafite verde | `#1F2A24` | Texto principal |
| <img src="docs/branding/swatches/4A5650.svg" width="48" height="24" alt="4A5650"> | Cinza verde | `#4A5650` | Texto secundário |
| <img src="docs/branding/swatches/DDE6D3.svg" width="48" height="24" alt="DDE6D3"> | Sálvia clara | `#DDE6D3` | Superfície suave |
| <img src="docs/branding/swatches/E4EBDD.svg" width="48" height="24" alt="E4EBDD"> | Sálvia clara 2 | `#E4EBDD` | Superfície suave |
| <img src="docs/branding/swatches/C5D3BB.svg" width="48" height="24" alt="C5D3BB"> | Sálvia clara 3 | `#C5D3BB` | Superfície suave |
| <img src="docs/branding/swatches/F3D9CB.svg" width="48" height="24" alt="F3D9CB"> | Argila | `#F3D9CB` | Atrasos e alertas suaves |
| <img src="docs/branding/swatches/7A3A20.svg" width="48" height="24" alt="7A3A20"> | Argila texto | `#7A3A20` | Texto sobre a cor argila |
| <img src="docs/branding/swatches/F1E4D3.svg" width="48" height="24" alt="F1E4D3"> | Areia | `#F1E4D3` | Superfície neutra quente |
| <img src="docs/branding/swatches/F0DDAA.svg" width="48" height="24" alt="F0DDAA"> | Ocre | `#F0DDAA` | Destaques e "nesta semana" |
| <img src="docs/branding/swatches/4A3F12.svg" width="48" height="24" alt="4A3F12"> | Ocre texto | `#4A3F12` | Texto sobre a cor ocre |
| <img src="docs/branding/swatches/EFE8DC.svg" width="48" height="24" alt="EFE8DC"> | Neutro | `#EFE8DC` | Sem lembrete |
| <img src="docs/branding/swatches/E2D6C4.svg" width="48" height="24" alt="E2D6C4"> | Borda quente | `#E2D6C4` | Bordas |
| <img src="docs/branding/swatches/B3392B.svg" width="48" height="24" alt="B3392B"> | Perigo | `#B3392B` | Ações de exclusão |
| <img src="docs/branding/swatches/FBE9E4.svg" width="48" height="24" alt="FBE9E4"> | Perigo claro | `#FBE9E4` | Fundo da confirmação de exclusão |

### Tipografia

- **Fraunces**: títulos e números de destaque (peso 400 e 500, espaçamento levemente negativo).
- **DM Sans**: textos, rótulos, campos e botões (peso 400 e 500).
- Rótulos pequenos em maiúsculas, com espaçamento entre letras, para chips e cabeçalhos de seção.

### Forma e espaçamento

- Botões e chips em formato de pílula (raio total), com 44px de altura mínima nos botões e 54px nos principais.
- Cards com cantos de 24px a 40px, em blocos de cores suaves.
- Campos com 54px de altura, cantos de 16px e borda de 1,5px.

### Componentes

- **Botões:** primário (preenchido sálvia), secundário (contorno sálvia), de exclusão (contorno vermelho). Cursor de clique em todos, e efeitos de hover apenas em dispositivos com mouse.
- **Chips de situação:** atrasada, hoje, em X dias e sem lembrete, cada um com sua cor.
- **Campos:** foco com borda sálvia e anel suave, sem azul do navegador.
- **Checkbox e rádio:** desenhados no padrão do sistema, com check creme sobre sálvia.
- **Seletor de cliente com busca** e **calendário próprio**, que substituem os controles nativos do navegador.
- **Cards de resumo** com número grande em Fraunces.
- **Barras de rolagem** finas, nas cores do sistema (claras e escuras).
- **Imagens:** produtos em embalagens com caixa e frasco sobre fundos de cor quente, com iluminação suave.

### Acessibilidade

Contraste de texto adequado nas cores principais, foco visível em todos os controles, navegação por teclado nos seletores, rótulos em todos os campos, respeito a `prefers-reduced-motion` nas animações e áreas de toque confortáveis no celular.

---

## Identidade visual

O resumo acima cobre o essencial do design system para quem está lendo o código. O guia completo de marca, com a paleta agrupada por papel, o uso correto da logo, a escala tipográfica e os estados do painel, está em [`docs/branding/README.md`](docs/branding/README.md).

---

## Stack e arquitetura

| Camada | Tecnologia |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack, Cache Components) |
| Linguagem | TypeScript |
| Estilos | Tailwind CSS |
| Autenticação | Firebase Authentication (e-mail e senha) |
| Banco de dados | Cloud Firestore |
| Hospedagem | Vercel |

A página pública é renderizada no servidor. A área da consultora é uma aplicação cliente protegida por login, que lê e grava diretamente no Firestore, e a segurança dos dados é garantida pelas regras do banco (veja [Segurança e privacidade](#segurança-e-privacidade)).

### Estrutura de pastas (resumo)

```
app/
  (consultora)/
    login/                 tela de login
    painel/                painel da semana
      clientes/            lista e ficha das clientes
      pedidos/novo/        novo pedido
  privacidade/, termos/    páginas legais
  produtos/                catálogo
components/
  vitrine/                 componentes da página pública
  consultora/              componentes do painel
  ui/                      seletor, calendário e outros controles
lib/
  firebase.ts              inicialização do Firebase
  firestore.ts             leitura e gravação de dados
  datas.ts                 datas, fuso e classificação de lembretes
  mensagens.ts             modelos das mensagens de WhatsApp
  legal.ts                 textos das páginas legais
scripts/                   seed de produtos, dados de demonstração e manifesto de imagens
docs/                      design, prints e regras do Firestore
public/img/                imagens do site
```

---

## Modelo de dados

**`clientes`**

| Campo | Tipo | Descrição |
|---|---|---|
| `nome` | texto | nome da cliente |
| `whatsapp` | texto | somente dígitos, com DDD |
| `observacoes` | texto | anotações da consultora |
| `origem` | `rose` ou `site` | quem cadastrou |
| `status` | `ativa` ou `novo_contato` | situação do cadastro |
| `consentimentoLgpd` | booleano | aceite de contato |
| `criadoEm` | texto ISO 8601 | data e hora do cadastro |

**`produtos`**: `nome`, `preco`, `prazoRecompraDias`, `ativo`.

**`pedidos`**

| Campo | Tipo | Descrição |
|---|---|---|
| `clienteId`, `clienteNome` | texto | a quem pertence o pedido |
| `produtoId`, `produtoNome` | texto | produto comprado |
| `quantidade` | número | unidades |
| `dataPedido` | `AAAA-MM-DD` | data da compra |
| `dataLembrete` | `AAAA-MM-DD` | `dataPedido` mais o prazo do produto |
| `lembreteStatus` | `pendente` ou `atendido` | situação do lembrete |

Índice composto necessário em `pedidos`: `lembreteStatus` (crescente) e `dataLembrete` (crescente).

---

## Segurança e privacidade

**Quem acessa o quê**
- Só a consultora, identificada pelo UID da conta dela, lê, edita e apaga clientes, pedidos e produtos.
- Visitantes não logados só conseguem **criar** um contato, e apenas com os campos permitidos: status `novo_contato`, origem `site`, aceite verdadeiro, nome de 2 a 100 caracteres, WhatsApp de 10 a 13 dígitos e observação de até 500 caracteres.
- A criação de contas novas está desativada no Firebase Authentication.
- As regras completas estão em [`docs/firestore.rules`](docs/firestore.rules).

**Proteção do formulário público**
- Campo escondido (honeypot) para barrar robôs.
- Bloqueio de reenvio por 30 segundos no mesmo navegador.
- Validação de todos os campos antes do envio.

**LGPD**
- O contato só é registrado com o aceite explícito da pessoa, que diz para que será usado: receber mensagens da Rose pelo WhatsApp sobre os produtos e a recompra.
- A política de privacidade informa os dados coletados, a finalidade, a base legal, onde ficam guardados, por quanto tempo e como exercer os direitos.
- A consultora consegue editar e **excluir** uma cliente e todo o histórico de pedidos dela pelo próprio painel.
- Nenhum dado é vendido ou compartilhado para publicidade, e não há cookies de análise ou de anúncios.

**Segredos**
- Variáveis de ambiente locais ficam em `.env.local`, que não é versionado.
- As chaves `NEXT_PUBLIC_FIREBASE_*` são públicas por natureza no Firebase; quem protege os dados são as regras do Firestore.

---

## Como rodar localmente

### Pré-requisitos
- Node.js 20 ou superior
- Um projeto no [Firebase](https://console.firebase.google.com)

### 1. Instalar

```bash
git clone https://github.com/matheusdias20/nature.git
cd nature
npm install
```

### 2. Configurar o Firebase
1. Crie um projeto e registre um **app web**.
2. Em **Authentication**, ative o provedor **E-mail/senha** e crie o usuário da consultora.
3. Em **Firestore**, crie o banco e publique as regras de [`docs/firestore.rules`](docs/firestore.rules), trocando `COLE_AQUI_O_UID_DA_ROSE` pelo UID do usuário da consultora.
4. Crie o índice composto de `pedidos` descrito em [Modelo de dados](#modelo-de-dados).
5. Em Authentication, nas configurações, desative a criação de contas por usuários.

### 3. Variáveis de ambiente
Copie `.env.example` para `.env.local` e preencha, **sem aspas, sem vírgula e sem espaços**:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
NEXT_PUBLIC_WHATSAPP_ROSE=
SEED_EMAIL=
SEED_PASSWORD=
```

`NEXT_PUBLIC_WHATSAPP_ROSE` é o número da consultora, só com dígitos, com 55 e DDD. `SEED_EMAIL` e `SEED_PASSWORD` são o login da consultora e servem apenas para os scripts locais.

### 4. Cadastrar os produtos e iniciar

```bash
npm run seed
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### Scripts

| Comando | O que faz |
|---|---|
| `npm run dev` | inicia o servidor de desenvolvimento |
| `npm run build` | gera a versão de produção |
| `npm run start` | roda a versão de produção |
| `npm run lint` | verifica o código |
| `npm run seed` | cadastra os produtos no Firestore |
| `npm run seed:demo` | cria clientes e pedidos fictícios para demonstração |
| `npm run limpar:demo` | apaga os dados de demonstração |

O script `scripts/gerar-manifesto-imagens.mjs` roda sozinho antes de `dev` e de `build` (não precisa ser chamado à mão) e gera `lib/imagens-manifesto.json` com a lista das imagens disponíveis em `public/img`.

---

## Dados de demonstração

Para mostrar o painel cheio, o projeto traz um gerador de dados fictícios: 18 clientes e cerca de 24 pedidos, com as datas calculadas a partir do dia em que o comando é executado, de modo que o painel sempre mostra clientes atrasadas, para hoje e para esta semana.

```bash
npm run seed:demo     # cria (e recria) os dados de demonstração
npm run limpar:demo   # apaga só o que foi criado pela demonstração
```

Os dados de demonstração são marcados com `demo: true` e nunca tocam nos cadastros reais.

---

## Deploy

O site é publicado na **Vercel**, integrado a este repositório.

1. Importe o repositório na Vercel (framework Next.js, sem alterar comandos).
2. Cadastre as variáveis `NEXT_PUBLIC_FIREBASE_*` e `NEXT_PUBLIC_WHATSAPP_ROSE`. **Não** cadastre `SEED_EMAIL` nem `SEED_PASSWORD`.
3. Faça o deploy e adicione o endereço gerado em **Authentication > Configurações > Domínios autorizados** no Firebase.
4. Variáveis `NEXT_PUBLIC_*` só valem a partir do próximo build: ao alterar uma, faça um novo deploy.

---

## Decisões de produto

- **Painel antes de tudo.** A tela central é a lista de quem contatar, ordenada por urgência, porque é a pergunta que a Rose responde toda semana.
- **Lembrete calculado, não digitado.** A consultora só registra o pedido; a data do lembrete nasce do prazo do produto, sem trabalho extra.
- **Envio manual no WhatsApp.** O sistema sugere o texto e abre a conversa, mas quem decide e envia é a Rose, o que preserva o tom pessoal do atendimento.
- **Mensagens por modelos, não por IA, no MVP.** Modelos revisáveis garantem um resultado previsível e sem custo; a IA fica como evolução.
- **Consentimento no início.** Todo contato nasce com o aceite registrado, e a consultora consegue apagar os dados quando pedido.
- **Uma consultora, um painel.** O MVP atende a Rose; vender para várias consultoras exigiria contas e separação de dados.

---

## Próximos passos

- Mensagens personalizadas por IA, a partir do histórico de compras e das observações da cliente.
- Lembretes por data específica de recompra com envio de notificação para a consultora.
- Registro de que a mensagem foi enviada e da resposta da cliente.
- Relatórios de recompra, como produtos mais recomprados e clientes que não voltaram.
- Suporte a várias consultoras, cada uma com a sua carteira de clientes.
- Importação das clientes existentes a partir de uma planilha.


---

## Como o projeto foi construído

O desenvolvimento aconteceu em fases: identidade visual e esboço das telas, página pública, estrutura de dados no Firebase, painel da consultora, integração entre site e painel, revisão de segurança e privacidade, e deploy.

O desenho das telas foi feito em um canvas de design (veja `docs/design`) e a implementação foi conduzida com assistência de IA (Claude, na IDE Antigravity), com prompts curtos e objetivos, uma etapa por vez, e revisão visual a cada entrega.

<!-- O registro dos prompts usados está em docs/prompt-log.md. Quando o arquivo existir, troque este comentário por: Veja o registro completo dos prompts em [`docs/prompt-log.md`](docs/prompt-log.md). -->

---

## Autor

**Matheus Vieira da Silva Pinto Dias**

[![GitHub](https://img.shields.io/badge/GitHub-matheusdias20-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/matheusdias20)

Projeto desenvolvido para fins educacionais, no desafio "Seis empresas, seis problemas" da Kodie Academy.
