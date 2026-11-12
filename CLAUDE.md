# Regras do projeto

- Mensagens de commit em português, no formato "tipo: descrição curta", tudo em minúsculas, verbo no infinitivo, sem ponto final.
- Tipos permitidos: feat, fix, docs, style, refactor, test, chore.
- Todo commit contém somente a mensagem e tem como autor apenas Matheus.
- Comentários de código e textos da interface em português do Brasil.
- Usar vírgula, ponto ou dois-pontos no lugar de travessão em qualquer texto.
- No Tailwind, usar as classes da escala padrão em vez de valores arbitrários em px quando houver equivalente (ex: w-65 em vez de w-[260px]), e usar leading-none e tracking-tight em vez de valores arbitrários equivalentes.
- Antes de concluir qualquer ajuste de estilo, comparar o diff e confirmar que nenhum posicionamento (absolute, translate, flex, grid) ou tamanho foi alterado fora do que foi pedido.
- Todas as telas seguem o mesmo movimento: hovers de 200 a 300ms, botões sobem 2px, cards sobem 4px com sombra, entrada com fade e subida de 16px, e prefers-reduced-motion respeitado.
