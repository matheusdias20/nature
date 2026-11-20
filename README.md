<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="public/logo/logo-nature-creme.svg">
  <img src="public/logo/logo-nature-verde.svg" alt="Naturê" width="220">
</picture>

**Painel de recompra para consultoras de cosméticos naturais**

Lembra a consultora de quem contatar, quando contatar e o que oferecer, para que nenhuma cliente fique sem repor o produto.

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

**Demonstração:** https://nature-ivory.vercel.app/

<img src="docs/prints/01-home.png" width="100%" alt="Página inicial da Naturê">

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
9. [Stack e arquitetura](#stack-e-arquitetura)
10. [Modelo de dados](#modelo-de-dados)
11. [Segurança e privacidade](#segurança-e-privacidade)
12. [Estrutura de pastas](#estrutura-de-pastas)
13. [Como rodar localmente](#como-rodar-localmente)
14. [Scripts disponíveis](#scripts-disponíveis)
15. [Deploy](#deploy)
16. [Fluxo de trabalho](#fluxo-de-trabalho)
17. [Identidade visual](#identidade-visual)
18. [Decisões técnicas](#decisões-técnicas)
19. [Decisões de produto](#decisões-de-produto)
20. [Próximos passos](#próximos-passos)
21. [Como o projeto foi construído](#como-o-projeto-foi-construído)
22. [Autor](#autor)

---

## Sobre o projeto

Este projeto é o MVP desenvolvido para o desafio **"Seis empresas, seis problemas"**, da Kodie Academy, a partir do briefing da empresa fictícia **Naturê**. O objetivo do desafio é entregar um produto funcional e um pitch que mostrem como a tecnologia resolve um problema real de negócio.

> A Naturê, a consultora Rose, as clientes e todos os dados de demonstração são fictícios.

### O que é a Naturê

A **Naturê** é uma marca de cosméticos naturais, com fórmulas de origem natural e sem exageros. A venda é feita por uma consultora, a **Rose**, que atende cerca de 70 clientes de forma próxima, principalmente pelo WhatsApp. O público do sistema é só ela: é uma ferramenta de trabalho pessoal, não uma loja virtual.

Catálogo atual:

<table width="100%">
<thead>
<tr><th width="1000">Produto<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="500">Prazo de recompra</th><th width="500">Preço</th></tr>
</thead>
<tbody>
<tr><td>Creme Facial Calêndula</td><td>45 dias</td><td>R$ 69,90</td></tr>
<tr><td>Sérum de Camomila</td><td>45 dias</td><td>R$ 79,90</td></tr>
<tr><td>Hidratante Corporal Karité</td><td>60 dias</td><td>R$ 54,90</td></tr>
<tr><td>Sabonete de Aveia</td><td>30 dias</td><td>R$ 24,90</td></tr>
<tr><td>Óleo de Amêndoas</td><td>45 dias</td><td>R$ 49,90</td></tr>
</tbody>
</table>

### O problema

Cada produto dura um número de dias. Com cerca de 70 clientes comprando em datas diferentes, a Rose precisa lembrar de quem está perto de acabar o produto para oferecer a recompra na hora certa. Lembrar de cabeça, ou procurar pelas conversas, faz com que algumas clientes sejam contatadas tarde demais e outras nunca sejam contatadas.

### Objetivo do sistema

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

As telas 11 (página inicial) e 12 (painel da semana) no celular aparecem logo abaixo, na seção [Versão para celular](#versão-para-celular).

### Versão para celular

<table width="100%">
<tr>
<td width="667"><img src="docs/prints/11-mobile-home.png" width="100%" alt="Página inicial no celular"><br>Página inicial<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></td>
<td width="667"><img src="docs/prints/13-mobile-login.png" width="100%" alt="Login no celular"><br>Login</td>
<td width="666"><img src="docs/prints/12-mobile-painel.png" width="100%" alt="Painel da consultora no celular"><br>Painel da consultora</td>
</tr>
</table>

---

## Como o lembrete de recompra funciona

1. A Rose registra um pedido com a cliente, o produto, a quantidade e a data.
2. O sistema calcula a **data do lembrete**: `data do pedido + prazo de recompra do produto`.
3. O lembrete fica com a situação **pendente**.
4. A cada abertura, o painel compara a data do lembrete com o dia de hoje (fuso `America/Sao_Paulo`) e classifica:

<table width="100%">
<thead>
<tr><th width="400">Situação<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="800">Regra</th><th width="300">Amostra</th><th width="500">Cor</th></tr>
</thead>
<tbody>
<tr><td><strong>Atrasada</strong></td><td>a data do lembrete já passou</td><td><img src="docs/branding/swatches/F3D9CB.svg" width="64" height="28" alt="F3D9CB"></td><td>argila</td></tr>
<tr><td><strong>Hoje</strong></td><td>a data do lembrete é hoje</td><td><img src="docs/branding/swatches/DDE6D3.svg" width="64" height="28" alt="DDE6D3"></td><td>sálvia clara</td></tr>
<tr><td><strong>Nesta semana</strong></td><td>de amanhã até hoje + 7 dias</td><td><img src="docs/branding/swatches/F0DDAA.svg" width="64" height="28" alt="F0DDAA"></td><td>ocre</td></tr>
<tr><td><strong>Sem lembrete</strong></td><td>nenhum lembrete pendente</td><td><img src="docs/branding/swatches/EFE8DC.svg" width="64" height="28" alt="EFE8DC"></td><td>neutro</td></tr>
</tbody>
</table>

5. A Rose entra em contato e marca como **atendida**, ou registra um novo pedido do mesmo produto, o que atende o lembrete antigo automaticamente.

Quando a cliente tem mais de um lembrete pendente, o painel mostra o mais próximo, para ela ser contatada uma vez só.

---

## Mensagens de WhatsApp

O painel sugere o texto de abordagem, em 3 versões que se alternam em "Gerar outra versão". O texto usa o primeiro nome da cliente, o produto comprado e, quando faz sentido, o prazo de duração.

A Rose pode editar o texto antes de enviar. O botão "Abrir no WhatsApp" abre a conversa já com a mensagem preenchida e **o envio é sempre manual**: o sistema não envia nada sozinho.

Nesta versão, as mensagens vêm de modelos de texto (`lib/mensagens.ts`). A geração por IA está prevista como evolução (veja [Próximos passos](#próximos-passos)).

---

## Stack e arquitetura

<table width="100%">
<thead>
<tr><th width="700">Camada<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="1300">Tecnologia</th></tr>
</thead>
<tbody>
<tr><td>Framework</td><td><img src="https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js"></td></tr>
<tr><td>Biblioteca de UI</td><td><img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React"></td></tr>
<tr><td>Linguagem</td><td><img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"></td></tr>
<tr><td>Estilos</td><td><img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS"></td></tr>
<tr><td>Autenticação</td><td><img src="https://img.shields.io/badge/Firebase_Authentication-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Firebase Authentication"></td></tr>
<tr><td>Banco de dados</td><td><img src="https://img.shields.io/badge/Cloud_Firestore-FFCA28?style=for-the-badge&logo=firebase&logoColor=black" alt="Cloud Firestore"></td></tr>
<tr><td>Hospedagem</td><td><img src="https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white" alt="Vercel"></td></tr>
<tr><td>Qualidade de código</td><td><img src="https://img.shields.io/badge/ESLint-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint"></td></tr>
<tr><td>Testes</td><td><img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest"></td></tr>
<tr><td>Geração dos prints deste README</td><td><img src="https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white" alt="Playwright"></td></tr>
</tbody>
</table>

A página pública é renderizada no servidor. A área da consultora é uma aplicação cliente protegida por login, que lê e grava diretamente no Firestore, e a segurança dos dados é garantida pelas regras do banco (veja [Segurança e privacidade](#segurança-e-privacidade)).

```mermaid
flowchart LR
  Visitante["Visitante<br/>(página pública)"]
  Consultora["Rose<br/>(área da consultora)"]

  subgraph Vercel["Next.js na Vercel"]
    Publico["Página pública<br/>renderizada no servidor"]
    Painel["Área da consultora<br/>aplicação cliente"]
  end

  subgraph FirebaseBox["Firebase"]
    Auth["Firebase Authentication"]
    Firestore["Cloud Firestore"]
  end

  WhatsApp["WhatsApp<br/>(envio manual)"]

  Visitante -- "formulário de contato" --> Publico
  Publico -- "grava contato (novo_contato)" --> Firestore
  Firestore -- "aparece em Novos contatos" --> Painel

  Consultora -- "e-mail e senha" --> Painel
  Painel -- "login" --> Auth
  Auth -- "sessão" --> Painel

  Painel -- "registra pedido" --> Firestore
  Firestore -- "calcula dataLembrete" --> Painel
  Painel -- "mensagem sugerida" --> WhatsApp
```

---

## Modelo de dados

<table width="100%">
<thead>
<tr><th colspan="3"><code>clientes</code></th></tr>
<tr><th width="500">Campo<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="400">Tipo</th><th width="1100">Descrição</th></tr>
</thead>
<tbody>
<tr><td><code>nome</code></td><td>texto</td><td>nome da cliente</td></tr>
<tr><td><code>whatsapp</code></td><td>texto</td><td>somente dígitos, com DDD</td></tr>
<tr><td><code>observacoes</code></td><td>texto</td><td>anotações da consultora</td></tr>
<tr><td><code>origem</code></td><td><code>rose</code> ou <code>site</code></td><td>quem cadastrou</td></tr>
<tr><td><code>status</code></td><td><code>ativa</code> ou <code>novo_contato</code></td><td>situação do cadastro</td></tr>
<tr><td><code>consentimentoLgpd</code></td><td>booleano</td><td>aceite de contato</td></tr>
<tr><td><code>criadoEm</code></td><td>texto ISO 8601</td><td>data e hora do cadastro</td></tr>
</tbody>
</table>

<table width="100%">
<thead>
<tr><th colspan="3"><code>produtos</code></th></tr>
<tr><th width="500">Campo<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="400">Tipo</th><th width="1100">Descrição</th></tr>
</thead>
<tbody>
<tr><td><code>nome</code></td><td>texto</td><td>nome do produto</td></tr>
<tr><td><code>preco</code></td><td>número</td><td>preço em reais</td></tr>
<tr><td><code>prazoRecompraDias</code></td><td>número</td><td>dias até sugerir a recompra</td></tr>
<tr><td><code>ativo</code></td><td>booleano</td><td>se aparece no catálogo</td></tr>
</tbody>
</table>

<table width="100%">
<thead>
<tr><th colspan="3"><code>pedidos</code></th></tr>
<tr><th width="500">Campo<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="400">Tipo</th><th width="1100">Descrição</th></tr>
</thead>
<tbody>
<tr><td><code>clienteId</code>, <code>clienteNome</code></td><td>texto</td><td>a quem pertence o pedido</td></tr>
<tr><td><code>produtoId</code>, <code>produtoNome</code></td><td>texto</td><td>produto comprado</td></tr>
<tr><td><code>quantidade</code></td><td>número</td><td>unidades</td></tr>
<tr><td><code>dataPedido</code></td><td><code>AAAA-MM-DD</code></td><td>data da compra</td></tr>
<tr><td><code>dataLembrete</code></td><td><code>AAAA-MM-DD</code></td><td><code>dataPedido</code> mais o prazo do produto</td></tr>
<tr><td><code>lembreteStatus</code></td><td><code>pendente</code> ou <code>atendido</code></td><td>situação do lembrete</td></tr>
</tbody>
</table>

Índice composto necessário em `pedidos`: `lembreteStatus` (crescente) e `dataLembrete` (crescente).

---

## Segurança e privacidade

**Quem acessa o quê**
- Só a consultora, identificada pelo UID da conta dela nas regras do Firestore, lê, edita e apaga clientes, pedidos e produtos.
- Visitantes não logados só conseguem **criar** um contato, e apenas com os campos permitidos: status `novo_contato`, origem `site`, aceite verdadeiro, nome de 2 a 100 caracteres, WhatsApp de 10 a 13 dígitos e observação de até 500 caracteres.
- A criação de contas novas está desativada no Firebase Authentication: só existe a conta da Rose, criada manualmente.
- As regras completas estão em [`docs/firestore.rules`](docs/firestore.rules).

**Proteção do formulário público**
- Campo escondido (honeypot) para barrar robôs.
- Bloqueio de reenvio por 30 segundos no mesmo navegador.
- Validação de todos os campos antes do envio.

**LGPD**
- O contato só é registrado com o aceite explícito da pessoa, que diz para que será usado: receber mensagens da Rose pelo WhatsApp sobre os produtos e a recompra.
- A [política de privacidade](app/privacidade/page.tsx) informa os dados coletados, a finalidade, a base legal, onde ficam guardados, por quanto tempo e como exercer os direitos; os [termos de uso](app/termos/page.tsx) completam as regras de uso do site.
- A consultora consegue editar e **excluir** uma cliente e todo o histórico de pedidos dela pelo próprio painel.
- Nenhum dado é vendido ou compartilhado para publicidade, e não há cookies de análise ou de anúncios.

**Segredos**
- Variáveis de ambiente locais ficam em `.env.local`, que não é versionado.
- As chaves `NEXT_PUBLIC_FIREBASE_*` são públicas por natureza no Firebase; quem protege os dados são as regras do Firestore.

---

## Estrutura de pastas

<table width="100%">
<thead>
<tr><th width="400">Pasta<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="1600">O que tem</th></tr>
</thead>
<tbody>
<tr><td><code>app/</code></td><td>rotas do Next.js (App Router): página pública, área da consultora protegida por login e páginas legais</td></tr>
<tr><td><code>components/</code></td><td>componentes React, em <code>vitrine/</code> (página pública), <code>consultora/</code> (painel) e <code>ui/</code> (seletor, calendário e outros controles genéricos)</td></tr>
<tr><td><code>lib/</code></td><td>lógica de negócio e integrações: Firebase, Firestore, cálculo de datas e lembretes, modelos de mensagem de WhatsApp e textos legais</td></tr>
<tr><td><code>docs/</code></td><td>documentação do projeto: telas de design, prints usados neste README, identidade visual e regras do Firestore</td></tr>
<tr><td><code>public/</code></td><td>imagens e logos servidos estaticamente pelo site</td></tr>
<tr><td><code>scripts/</code></td><td>scripts Node auxiliares: seed de dados, geração e arredondamento dos prints e geração do manifesto de imagens</td></tr>
<tr><td><code>types/</code></td><td>tipos TypeScript compartilhados entre as camadas</td></tr>
</tbody>
</table>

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

<table width="100%">
<thead>
<tr><th width="800">Variável<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="1200">Descrição</th></tr>
</thead>
<tbody>
<tr><td><code>NEXT_PUBLIC_FIREBASE_API_KEY</code></td><td>chave de API pública do projeto Firebase</td></tr>
<tr><td><code>NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN</code></td><td>domínio de autenticação do Firebase</td></tr>
<tr><td><code>NEXT_PUBLIC_FIREBASE_PROJECT_ID</code></td><td>identificador do projeto no Firebase</td></tr>
<tr><td><code>NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET</code></td><td>bucket de armazenamento do Firebase</td></tr>
<tr><td><code>NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID</code></td><td>identificador do remetente do Firebase Cloud Messaging</td></tr>
<tr><td><code>NEXT_PUBLIC_FIREBASE_APP_ID</code></td><td>identificador do app registrado no Firebase</td></tr>
<tr><td><code>NEXT_PUBLIC_WHATSAPP_ROSE</code></td><td>número de WhatsApp da consultora, só com dígitos, com 55 e DDD</td></tr>
<tr><td><code>SEED_EMAIL</code></td><td>e-mail da consultora, usado apenas pelos scripts de seed locais</td></tr>
<tr><td><code>SEED_PASSWORD</code></td><td>senha da consultora, usada apenas pelos scripts de seed locais</td></tr>
</tbody>
</table>

### 4. Cadastrar os produtos e iniciar

```bash
npm run seed
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

### 5. Build e lint

```bash
npm run build
npm run lint
```

Veja a lista completa de comandos em [Scripts disponíveis](#scripts-disponíveis).

---

## Scripts disponíveis

<table width="100%">
<thead>
<tr><th width="900">Comando<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="1100">O que faz</th></tr>
</thead>
<tbody>
<tr><td><code>npm run dev</code></td><td>inicia o servidor de desenvolvimento</td></tr>
<tr><td><code>npm run build</code></td><td>gera a versão de produção</td></tr>
<tr><td><code>npm run start</code></td><td>roda a versão de produção já construída</td></tr>
<tr><td><code>npm run lint</code></td><td>verifica o código com o ESLint</td></tr>
<tr><td><code>npm run test</code></td><td>roda os testes com o Vitest</td></tr>
<tr><td><code>npm run seed</code></td><td>cadastra os produtos no Firestore</td></tr>
<tr><td><code>npm run seed:demo</code></td><td>cria clientes e pedidos fictícios para demonstração</td></tr>
<tr><td><code>npm run limpar:demo</code></td><td>apaga os dados de demonstração</td></tr>
<tr><td><code>node scripts/gerar-manifesto-imagens.mjs</code></td><td>gera <code>lib/imagens-manifesto.json</code> a partir de <code>public/img</code>; roda sozinho antes de <code>dev</code> e de <code>build</code></td></tr>
<tr><td><code>node scripts/gerar-prints.mjs</code></td><td>gera, com o Playwright, os prints de <code>docs/prints</code> usados neste README (aceita nomes de prints como argumento)</td></tr>
<tr><td><code>node scripts/gerar-paleta.mjs</code></td><td>gera as amostras de cor em <code>docs/branding/swatches</code></td></tr>
<tr><td><code>node scripts/arredondar-prints.mjs</code></td><td>arredonda os cantos dos prints já existentes em <code>docs/prints</code></td></tr>
</tbody>
</table>

Os dados de demonstração criados por `npm run seed:demo` são marcados com `demo: true` e nunca tocam nos cadastros reais: 18 clientes e cerca de 24 pedidos, com as datas calculadas a partir do dia em que o comando é executado, de modo que o painel sempre mostra clientes atrasadas, para hoje e para esta semana.

---

## Deploy

O site é publicado na **Vercel**, integrado a este repositório, com a branch `main` como produção.

1. Importe o repositório na Vercel (framework Next.js, sem alterar comandos).
2. Cadastre as variáveis `NEXT_PUBLIC_FIREBASE_*` e `NEXT_PUBLIC_WHATSAPP_ROSE`. **Não** cadastre `SEED_EMAIL` nem `SEED_PASSWORD`.
3. Faça o deploy e adicione o endereço gerado em **Authentication > Configurações > Domínios autorizados** no Firebase.
4. Variáveis `NEXT_PUBLIC_*` só valem a partir do próximo build: ao alterar uma, faça um novo deploy.

---

## Fluxo de trabalho

- `develop` é a branch de trabalho do dia a dia; `main` é a branch de produção, publicada na Vercel.
- `main` só recebe código através de um merge de `develop` (sem rebase), quando um conjunto de mudanças está pronto para ir ao ar.
- Commits seguem o padrão [Conventional Commits](https://www.conventionalcommits.org/), em português: `tipo: descrição curta`, tudo em minúsculas, verbo no infinitivo, sem ponto final. Tipos usados: `feat`, `fix`, `docs`, `style`, `refactor`, `test` e `chore`.

---

## Identidade visual

A identidade segue a ideia de **botânica editorial**: papel creme, verde sálvia profundo e um acento terracota, com tipografia serifada elegante nos títulos e formas arredondadas e acolhedoras.

### Logo

Wordmark "Nature" em serifa de peso forte, com uma pequena folha terracota sobre o último "e", que funciona como acento. Há versões em verde, creme e monocromáticas, e o favicon é a folha terracota sobre fundo creme.

### Cores

<table width="100%" cellpadding="10">
<thead>
<tr><th width="400">Amostra<img src="docs/branding/espaco.svg" width="2000" height="1" alt=""></th><th width="900">Cor</th><th width="700">Código</th></tr>
</thead>
<tbody>
<tr><td colspan="3"><strong>Fundos</strong></td></tr>
<tr><td><img src="docs/branding/swatches/FAF6F0.svg" width="64" height="28" alt="FAF6F0"></td><td>Creme</td><td><code>#FAF6F0</code></td></tr>
<tr><td><img src="docs/branding/swatches/F1E4D3.svg" width="64" height="28" alt="F1E4D3"></td><td>Areia</td><td><code>#F1E4D3</code></td></tr>
<tr><td><img src="docs/branding/swatches/DDE6D3.svg" width="64" height="28" alt="DDE6D3"></td><td>Sálvia clara</td><td><code>#DDE6D3</code></td></tr>
<tr><td><img src="docs/branding/swatches/E4EBDD.svg" width="64" height="28" alt="E4EBDD"></td><td>Sálvia clara 2</td><td><code>#E4EBDD</code></td></tr>
<tr><td><img src="docs/branding/swatches/C5D3BB.svg" width="64" height="28" alt="C5D3BB"></td><td>Sálvia clara 3</td><td><code>#C5D3BB</code></td></tr>
<tr><td colspan="3"><strong>Texto</strong></td></tr>
<tr><td><img src="docs/branding/swatches/1F2A24.svg" width="64" height="28" alt="1F2A24"></td><td>Grafite verde</td><td><code>#1F2A24</code></td></tr>
<tr><td><img src="docs/branding/swatches/4A5650.svg" width="64" height="28" alt="4A5650"></td><td>Cinza verde</td><td><code>#4A5650</code></td></tr>
<tr><td><img src="docs/branding/swatches/2F4A3A.svg" width="64" height="28" alt="2F4A3A"></td><td>Sálvia</td><td><code>#2F4A3A</code></td></tr>
<tr><td><img src="docs/branding/swatches/3F4A44.svg" width="64" height="28" alt="3F4A44"></td><td>Texto de corpo</td><td><code>#3F4A44</code></td></tr>
<tr><td colspan="3"><strong>Acentos</strong></td></tr>
<tr><td><img src="docs/branding/swatches/C8734F.svg" width="64" height="28" alt="C8734F"></td><td>Terracota</td><td><code>#C8734F</code></td></tr>
<tr><td><img src="docs/branding/swatches/A9502F.svg" width="64" height="28" alt="A9502F"></td><td>Terracota texto</td><td><code>#A9502F</code></td></tr>
<tr><td colspan="3"><strong>Estados do painel</strong></td></tr>
<tr><td><img src="docs/branding/swatches/F3D9CB.svg" width="64" height="28" alt="F3D9CB"></td><td>Argila</td><td><code>#F3D9CB</code></td></tr>
<tr><td><img src="docs/branding/swatches/7A3A20.svg" width="64" height="28" alt="7A3A20"></td><td>Argila texto</td><td><code>#7A3A20</code></td></tr>
<tr><td><img src="docs/branding/swatches/F0DDAA.svg" width="64" height="28" alt="F0DDAA"></td><td>Ocre</td><td><code>#F0DDAA</code></td></tr>
<tr><td><img src="docs/branding/swatches/4A3F12.svg" width="64" height="28" alt="4A3F12"></td><td>Ocre texto</td><td><code>#4A3F12</code></td></tr>
<tr><td><img src="docs/branding/swatches/EFE8DC.svg" width="64" height="28" alt="EFE8DC"></td><td>Neutro</td><td><code>#EFE8DC</code></td></tr>
<tr><td><img src="docs/branding/swatches/4A3A30.svg" width="64" height="28" alt="4A3A30"></td><td>Argila texto suave</td><td><code>#4A3A30</code></td></tr>
<tr><td><img src="docs/branding/swatches/C9B574.svg" width="64" height="28" alt="C9B574"></td><td>Ocre borda</td><td><code>#C9B574</code></td></tr>
<tr><td colspan="3"><strong>Bordas</strong></td></tr>
<tr><td><img src="docs/branding/swatches/E2D6C4.svg" width="64" height="28" alt="E2D6C4"></td><td>Borda quente</td><td><code>#E2D6C4</code></td></tr>
<tr><td><img src="docs/branding/swatches/CDBFAA.svg" width="64" height="28" alt="CDBFAA"></td><td>Borda de campo</td><td><code>#CDBFAA</code></td></tr>
<tr><td colspan="3"><strong>Ações de exclusão</strong></td></tr>
<tr><td><img src="docs/branding/swatches/B3392B.svg" width="64" height="28" alt="B3392B"></td><td>Perigo</td><td><code>#B3392B</code></td></tr>
<tr><td><img src="docs/branding/swatches/FBE9E4.svg" width="64" height="28" alt="FBE9E4"></td><td>Perigo claro</td><td><code>#FBE9E4</code></td></tr>
<tr><td><img src="docs/branding/swatches/962F23.svg" width="64" height="28" alt="962F23"></td><td>Perigo escuro</td><td><code>#962F23</code></td></tr>
<tr><td colspan="3"><strong>Interação e superfícies</strong></td></tr>
<tr><td><img src="docs/branding/swatches/243B2D.svg" width="64" height="28" alt="243B2D"></td><td>Sálvia escura</td><td><code>#243B2D</code></td></tr>
<tr><td><img src="docs/branding/swatches/5E7A66.svg" width="64" height="28" alt="5E7A66"></td><td>Sálvia média</td><td><code>#5E7A66</code></td></tr>
<tr><td><img src="docs/branding/swatches/3F5C4B.svg" width="64" height="28" alt="3F5C4B"></td><td>Sálvia suave</td><td><code>#3F5C4B</code></td></tr>
<tr><td><img src="docs/branding/swatches/FFFFFF.svg" width="64" height="28" alt="FFFFFF"></td><td>Branco</td><td><code>#FFFFFF</code></td></tr>
</tbody>
</table>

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

O guia completo de marca, com a lógica de cada escolha de cor e as regras de uso da logo em detalhe, está em [`docs/branding/README.md`](docs/branding/README.md).

---

## Decisões técnicas

- **Por que Next.js.** O App Router permite misturar, no mesmo projeto e no mesmo deploy, uma página pública renderizada no servidor (melhor para carregamento) com uma área logada majoritariamente client-side.
- **Por que Firebase.** Authentication e Firestore cobrem login e banco de dados em tempo real sem precisar manter um backend próprio, o que é suficiente para um MVP com uma única consultora.
- **Por que Vercel.** Integração nativa com Next.js, deploy automático a cada push e um preview para cada branch, sem configuração extra.
- **Por que 3 modelos de mensagem em vez de IA na v1.** Um resultado previsível, revisável e sem custo de API externa; como a Rose sempre edita antes de enviar, o modelo só precisa ser um bom ponto de partida.
- **Por que o lembrete é calculado a partir do pedido, e não salvo como valor fixo.** A data nasce de uma regra (`data do pedido + prazo do produto`); calcular na hora evita que o dado fique desatualizado se o prazo de um produto mudar depois.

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
