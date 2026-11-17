const MODELOS_MENSAGEM = [
  "Oi, {nome}! Tudo bem? Já faz um tempinho que você levou o {produto}. Quer que eu separe um para você esta semana?",
  "Oi, {nome}! Passando para saber como você está gostando do {produto}. Se já estiver acabando, posso separar outro para você.",
  "Olá, {nome}! Lembrei de você: o {produto} costuma durar cerca de {prazo} dias. Quer repor? Me avisa que eu separo para você.",
];

export function totalVersoesMensagem(): number {
  return MODELOS_MENSAGEM.length;
}

export function gerarMensagem(
  indice: number,
  dados: { nome: string; produto: string; prazo: number },
): string {
  const modelo = MODELOS_MENSAGEM[indice % MODELOS_MENSAGEM.length];
  return modelo
    .replaceAll("{nome}", dados.nome)
    .replaceAll("{produto}", dados.produto)
    .replaceAll("{prazo}", String(dados.prazo));
}
