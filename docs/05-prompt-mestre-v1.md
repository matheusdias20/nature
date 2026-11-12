# Prompt mestre v1

**Branch:** `docs/prompt-mestre` | **Papel:** AI Builder

Cole o bloco abaixo na ferramenta de código com IA (Claude Code, Cursor ou similar).

```
Você é um desenvolvedor sênior. Construa o MVP "Naturê" em Next.js (App Router) + TypeScript + Tailwind + Firebase (Authentication e Firestore), pronto para deploy na Vercel.

CONTEXTO
Rose é consultora de cosméticos naturais e controla ~70 clientes em um caderno. Ela precisa saber, em 10 segundos, para quem ligar hoje. O sistema registra clientes e pedidos, calcula o lembrete de recompra por data e mostra um painel de quem contatar. Usuária: uma pessoa, não técnica, no celular e no notebook.

TELAS
1. Página pública (/): hero, ingredientes, produtos mais pedidos, problema e solução, dicas de cuidado, depoimentos (placeholders), formulário "Quer ser atendida pela Rose?" (nome, WhatsApp, checkbox LGPD), rodapé.
2. Login (/entrar): e-mail e senha via Firebase Authentication, com mensagem de erro e opção "Esqueci a senha".
3. Painel da semana (/painel): contadores Atrasadas, Para hoje, Nesta semana; lista "Quem contatar" com abas; card de mensagem para a cliente selecionada com botões "Abrir no WhatsApp" e "Gerar outra versão".
4. Clientes (/clientes): lista com busca, criar e editar.
5. Novo pedido (/pedidos/novo): escolher cliente, produto (cards com prazo), quantidade e data; mostrar o lembrete que será criado; salvar.

MODELO DE DADOS
Coleções do Firestore:
clientes(nome, whatsapp, observacoes, origem, status, consentimentoLgpd, criadoEm)
produtos(nome, preco, prazoRecompraDias, ativo)
pedidos(clienteId, clienteNome, produtoId, produtoNome, quantidade, dataPedido, dataLembrete, lembreteStatus)
Datas como texto AAAA-MM-DD. O lembrete fica dentro do pedido (dataLembrete e lembreteStatus).
Crie as Firestore Rules, o índice composto necessário e um script de seed com dados FICTÍCIOS: 8 clientes e 5 produtos (Creme Facial Calêndula 45d R$ 69,90; Sérum de Camomila 45d R$ 79,90; Hidratante Corporal Karité 60d R$ 54,90; Sabonete de Aveia 30d R$ 24,90; Óleo de Amêndoas 45d R$ 49,90), com datas que gerem 1 atrasada, 3 hoje e 4 na semana.

REGRAS
- dataLembrete = dataPedido + prazoRecompraDias, calculado e gravado ao salvar o pedido.
- Atrasada: data < hoje. Hoje: data = hoje. Semana: de hoje+1 até hoje+7. Usar datas sem hora.
- Formulário público só cria cliente com status "novo_contato", origem "site" e consentimentoLgpd true; não lê nada.
- Mensagem de WhatsApp: função que recebe primeiro nome da cliente e produto e devolve texto curto e caloroso; 3 variações para "Gerar outra versão". Link wa.me com texto codificado.
- Rotas do painel protegidas por login; Firestore Rules exigindo autenticação em todas as coleções.

VISUAL (Direção "Botânica editorial")
Cores: creme #FAF6F0, verde sálvia #2F4A3A, terracota #C8734F (texto de destaque #A9502F), tons sálvia #DDE6D3 e #E4EBDD, argila #F3D9CB, areia #F1E4D3, ocre #F0DDAA, borda #E2D6C4, texto secundário #4A5650.
Fontes: Fraunces (títulos) e DM Sans (corpo).
Estilo: botões em pílula, cantos muito arredondados (28 a 44px), chips em caixa alta pequenos, cards flutuantes, molduras de foto em arco. Logo: palavra "Naturê" em Fraunces, com uma folha no lugar do circunflexo do último "e".
Painel: sidebar flutuante verde escuro (Painel da semana, Clientes, Pedidos, Ver página pública, usuária Rose).
Imagens: usar placeholders em /public/img com nomes descritivos; eu substituo depois.

REQUISITOS
- Responsivo (375px e 1360px).
- Textos em português do Brasil, sem travessão.
- Configuração do Firebase em variáveis NEXT_PUBLIC_FIREBASE_* no .env.local (.env.example no repositório).
- README com como rodar, variáveis de ambiente e deploy.

ENTREGUE
Primeiro o plano de arquivos e depois o código por etapas: (1) projeto, Firebase e seed; (2) página pública; (3) login e painel; (4) clientes; (5) novo pedido e lembretes; (6) mensagem de WhatsApp. Pare ao fim de cada etapa para eu testar.
```

## Passos de uso
1. Rodar a etapa 1 e conferir se o Firestore e o seed funcionam.
2. Seguir etapa por etapa, testando cada uma com o checklist de QA.
3. Registrar cada prompt e resultado no Prompt Log.

## Extensão opcional (IA real)
Trocar a função de mensagem por uma chamada a um modelo de linguagem em rota de servidor (a chave fica só no servidor), enviando apenas primeiro nome e produto. Se der errado, manter as 3 variações por template.
