# Naturê

Painel para a Rose controlar clientes, pedidos e lembretes de recompra de cosméticos naturais, no lugar do caderno.

## O que é

O projeto resolve um problema simples: Rose atende cerca de 70 clientes e perde vendas de recompra porque não sabe quando cada uma deve voltar a comprar. O Naturê calcula a data de recompra a partir do pedido e do prazo de cada produto, e separa quem está atrasado, quem é hoje e quem é da semana.

## Tecnologias

- Next.js (App Router) com TypeScript
- Tailwind CSS
- Vitest para testes

## Como rodar

```bash
npm install
npm run dev
```

Acesse http://localhost:3000.

## Como testar

```bash
npm test
```

## Dados de demonstração

Para apresentar o painel com clientes e lembretes variados, sem usar dados reais:

```bash
npm run seed:demo    # cria 18 clientes e pedidos fictícios (marcados com demo: true)
npm run limpar:demo  # apaga só os dados criados por seed:demo
```

`npm run seed:demo` pode ser rodado várias vezes: ele sempre apaga a demonstração anterior antes de criar uma nova. Todos os nomes, WhatsApp e pedidos gerados são fictícios.
