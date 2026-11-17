import type { ClasseLembrete } from "@/types";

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

export function hojeSaoPaulo(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO_HORARIO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function somarDias(data: string, dias: number): string {
  const dataBase = paraDataUtc(data);
  dataBase.setUTCDate(dataBase.getUTCDate() + dias);
  return paraTexto(dataBase);
}

export function calcularDataLembrete(
  dataPedido: string,
  prazoRecompraDias: number,
): string {
  return somarDias(dataPedido, prazoRecompraDias);
}

export function classificarLembrete(dataLembrete: string): ClasseLembrete {
  const diffDias = Math.round(
    (paraDataUtc(dataLembrete).getTime() -
      paraDataUtc(hojeSaoPaulo()).getTime()) /
      (1000 * 60 * 60 * 24),
  );

  if (diffDias < 0) return "atrasada";
  if (diffDias === 0) return "hoje";
  if (diffDias >= 1 && diffDias <= 7) return "semana";
  return "futuro";
}

export function formatarDataBR(data: string): string {
  const [ano, mes, dia] = data.split("-");
  return `${dia}/${mes}/${ano}`;
}

export function formatarDataLonga(data: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(paraDataUtc(data));
}

export function pluralizarDias(dias: number): string {
  return `${dias} ${dias === 1 ? "dia" : "dias"}`;
}

export function diasEntre(dataMaisRecente: string, dataMaisAntiga: string): number {
  return Math.round(
    (paraDataUtc(dataMaisRecente).getTime() -
      paraDataUtc(dataMaisAntiga).getTime()) /
      (1000 * 60 * 60 * 24),
  );
}

export function formatarTempoRelativo(data: string): string {
  const diffDias = diasEntre(hojeSaoPaulo(), data);

  if (diffDias === 0) return "hoje";
  if (diffDias === 1) return "ontem";
  return `há ${diffDias} dias`;
}

export function formatarContatoRelativo(dataHoraIso: string): string {
  const dataObjeto = new Date(dataHoraIso);
  const dataTexto = new Intl.DateTimeFormat("en-CA", {
    timeZone: FUSO_HORARIO,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(dataObjeto);
  const hora = new Intl.DateTimeFormat("pt-BR", {
    timeZone: FUSO_HORARIO,
    hour: "2-digit",
    minute: "2-digit",
  }).format(dataObjeto);

  const hoje = hojeSaoPaulo();
  if (dataTexto === hoje) return `hoje às ${hora}`;
  if (dataTexto === somarDias(hoje, -1)) return `ontem às ${hora}`;
  return formatarDataBR(dataTexto);
}
