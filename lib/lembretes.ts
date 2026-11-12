export type ClassificacaoLembrete = "atrasada" | "hoje" | "semana" | "futuro";

const FUSO_HORARIO = "America/Sao_Paulo";

function paraDataUtc(data: string): Date {
  const [ano, mes, dia] = data.split("-").map(Number);
  return new Date(Date.UTC(ano, mes - 1, dia));
}

function paraTexto(data: Date): string {
  const ano = data.getUTCFullYear().toString().padStart(4, "0");
  const mes = (data.getUTCMonth() + 1).toString().padStart(2, "0");
  const dia = data.getUTCDate().toString().padStart(2, "0");
  return `${ano}-${mes}-${dia}`;
}

export function hoje(): string {
  const partes = new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO_HORARIO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  return partes;
}

export function somarDias(data: string, dias: number): string {
  const dataBase = paraDataUtc(data);
  dataBase.setUTCDate(dataBase.getUTCDate() + dias);
  return paraTexto(dataBase);
}

export function calcularDataLembrete(
  dataPedido: string,
  prazoDias: number,
): string {
  return somarDias(dataPedido, prazoDias);
}

export function classificarLembrete(
  dataLembrete: string,
  dataHoje: string,
): ClassificacaoLembrete {
  const diffDias = Math.round(
    (paraDataUtc(dataLembrete).getTime() - paraDataUtc(dataHoje).getTime()) /
      (1000 * 60 * 60 * 24),
  );

  if (diffDias < 0) return "atrasada";
  if (diffDias === 0) return "hoje";
  if (diffDias >= 1 && diffDias <= 7) return "semana";
  return "futuro";
}
