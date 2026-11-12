# Regras do projeto

- Mensagens de commit em português, no formato "tipo: descrição curta", tudo em minúsculas, verbo no infinitivo, sem ponto final.
- Tipos permitidos: feat, fix, docs, style, refactor, test, chore.
- Todo commit contém somente a mensagem e tem como autor apenas Matheus.
- Comentários de código e textos da interface em português do Brasil.
- Usar vírgula, ponto ou dois-pontos no lugar de travessão em qualquer texto.
- No Tailwind, usar as classes da escala padrão em vez de valores arbitrários em px quando houver equivalente (ex: w-65 em vez de w-[260px]), e usar leading-none e tracking-tight em vez de valores arbitrários equivalentes.
- Antes de concluir qualquer ajuste de estilo, comparar o diff e confirmar que nenhum posicionamento (absolute, translate, flex, grid) ou tamanho foi alterado fora do que foi pedido.
- Movimento enxuto e estratégico: hover só em elementos clicáveis, 200 a 250ms; botão muda de cor e sobe no máximo 1px; card de conteúdo não se move, só a foto reage; entrada ao rolar com fade e subida de 12px; nada em loop, exceto carrossel automático. Texto de botão nunca herda cor de link, e todo estado tem contraste mínimo 4.5:1. prefers-reduced-motion respeitado.
