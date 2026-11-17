# PRD de uma página: Naturê

**Branch:** `docs/prd-po` | **Papel:** PO

## 1. Problema
Rose controla ~70 clientes em um caderno. Perde vendas de recompra porque não sabe quando cada cliente deve voltar a comprar.

## 2. Usuária
Rose (consultora, uso diário, celular e notebook). Usuária secundária: a visitante da página pública, que pode virar cliente.

## 3. Objetivo e métrica
Rose identifica para quem ligar hoje em até 10 segundos após abrir o painel.
Métricas de demonstração: tempo até achar a lista do dia; número de lembretes gerados automaticamente.

## 4. Histórias de usuário
1. Como Rose, quero cadastrar uma cliente para não depender do caderno.
2. Como Rose, quero registrar um pedido e ver o lembrete criado sozinho, para não calcular datas.
3. Como Rose, quero abrir o painel e ver atrasadas, hoje e semana, para saber quem contatar.
4. Como Rose, quero uma mensagem de WhatsApp pronta para a cliente, para contatar sem escrever do zero.
5. Como visitante, quero pedir atendimento pela página pública e deixar meu contato.

## 5. Escopo da v1
| Tela | O que faz |
|---|---|
| Página pública | Hero, produtos mais pedidos, dicas, formulário de contato com aceite de LGPD |
| Login | Acesso da Rose ao painel |
| Painel da semana | Contadores, lista "Quem contatar", mensagem pronta |
| Clientes | Lista, busca, cadastro e edição |
| Novo pedido | Cliente, produto, quantidade, data; lembrete criado ao salvar |

## 6. Regras de negócio
- Data do lembrete = data do pedido + prazo de recompra do produto.
- Prazos: Creme Facial Calêndula 45d, Sérum de Camomila 45d, Hidratante Corporal Karité 60d, Sabonete de Aveia 30d, Óleo de Amêndoas 45d.
- Classificação: **atrasada** (data anterior a hoje), **hoje**, **semana** (próximos 7 dias).
- Lead da página pública entra na lista de clientes com status "novo contato".
- Ao registrar novo pedido da mesma cliente e produto, o lembrete anterior é dado como atendido.

## 7. Fora do escopo
Pagamento, estoque, multiusuário, envio automático de WhatsApp, app nativo.

## 8. Critérios de aceite
- [ ] Cadastrar cliente e vê-la na lista.
- [ ] Salvar pedido gera lembrete com data correta.
- [ ] Painel separa atrasadas, hoje e semana corretamente.
- [ ] Botão "Abrir no WhatsApp" abre conversa com texto pronto.
- [ ] Painel só abre com login.
- [ ] Página pública não mostra dado de cliente.

## 9. Tecnologia
Next.js, Firebase Authentication (e-mail e senha) e Firestore, deploy na Vercel.

## 10. Riscos
Tempo curto (trabalho individual), imagens de IA sem consistência, cálculo de datas com fuso. Mitigação: escopo mínimo, prompt base de imagem, testes das datas no QA.
