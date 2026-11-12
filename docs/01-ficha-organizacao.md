# Ficha de organização

**Branch:** `docs/ficha-organizacao` | **Responsável:** Matheus (todos os papéis)

| Campo | Resposta |
|---|---|
| Nome do projeto | Naturê |
| Briefing escolhido | Naturê (Cosméticos) |
| Integrante | Matheus Dias, trabalhando sozinho |
| Papéis | PO, UX/UI, Tech Lead, AI Builder, QA e Privacy: todos com o Matheus |
| Ferramenta | Código com IA (sem Bubble). Stack proposta: Next.js + Firebase (Auth e Firestore) + Vercel |
| Entrega | 02/12/2026 (pitch e funcionamento) |

## Problema em uma frase
Rose, consultora de cosméticos naturais, guarda cerca de 70 clientes num caderno e não sabe, sem folhear, quem está na hora de recomprar.

## Persona
**Rose**, ~50 anos, vende por WhatsApp e indicação. Usa celular e notebook, não é técnica. Quer abrir o sistema e saber para quem ligar hoje.

## 3 funcionalidades obrigatórias
1. Cadastro de clientes (nome, WhatsApp, observações).
2. Registro de pedidos, com o lembrete de recompra calculado pela data do pedido mais o prazo do produto.
3. Painel "Quem contatar esta semana", com atrasadas, hoje e semana.

## Diferencial (opcional de IA)
Mensagem de WhatsApp personalizada para cada cliente, gerada a partir do produto comprado.

## Fora do escopo da v1
Pagamento online, estoque, multiusuário, login de cliente, envio automático de WhatsApp, relatórios financeiros, app nativo.

## Frase da solução (pitch)
"A Naturê mostra para a Rose, em 10 segundos, para quem ligar hoje, e já deixa a mensagem pronta."

## Duas páginas
- **Pública (vitrine):** apresenta produtos e dicas, tem formulário "Quer ser atendida pela Rose?". Não exibe nenhum dado de cliente.
- **Privada (painel):** exige login. Painel da semana, clientes, novo pedido.
