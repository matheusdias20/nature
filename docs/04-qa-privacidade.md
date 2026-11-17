# QA e Privacidade

**Branch:** `docs/qa-privacy` | **Papel:** QA e Privacy

## Checklist funcional
- [ ] Cadastrar cliente com nome e WhatsApp; campos vazios mostram erro claro.
- [ ] Editar cliente.
- [ ] Salvar pedido cria lembrete com data = pedido + prazo.
- [ ] Pedido de 45d feito hoje aparece só daqui a 45 dias.
- [ ] Lembrete com data ontem aparece em "Atrasadas".
- [ ] Lembrete com data hoje aparece em "Hoje".
- [ ] Lembrete em 3 dias aparece em "Nesta semana"; em 10 dias não aparece.
- [ ] Botão WhatsApp abre `wa.me` com o texto da mensagem.
- [ ] Formulário público cria cliente com status "novo contato".
- [ ] Painel funciona no celular (375px) e no notebook.

## Checklist de privacidade (LGPD)
- [ ] Painel, clientes e pedidos exigem login; acesso direto por URL redireciona ao login.
- [ ] Página pública não exibe nenhum dado de cliente nem depoimento real sem autorização.
- [ ] Formulário público tem checkbox de consentimento e link para aviso de privacidade.
- [ ] Só os dados necessários são coletados (nome, WhatsApp, observação de pele).
- [ ] Nenhum dado real de cliente nos testes: só dados fictícios.
- [ ] Chaves (Firebase, IA) em variáveis de ambiente, nunca no repositório (`.env` no `.gitignore`).
- [ ] Regras do Firestore publicadas: tudo exige login, exceto o create de novo contato; testar leitura sem login (deve falhar).
- [ ] Mensagem de IA não envia dados sensíveis além do primeiro nome e do produto.
- [ ] Imagens geradas por IA identificadas como ilustrativas.

## Casos de borda
Cliente sem pedido, WhatsApp com formatos diferentes, pedido com data futura, dois pedidos do mesmo produto, mudança de horário (usar data sem hora).

## Registro de testes
| Data | Teste | Resultado | Correção |
|---|---|---|---|
| | | | |
