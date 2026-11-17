import { describe, expect, it } from "vitest";
import { classificarLembrete, somarDias } from "./lembretes";

const HOJE = "2026-11-12";

describe("classificarLembrete", () => {
  it("classifica como atrasada quando a data é anterior a hoje", () => {
    expect(classificarLembrete("2026-11-09", HOJE)).toBe("atrasada");
  });

  it("classifica como hoje quando a data é igual a hoje", () => {
    expect(classificarLembrete(HOJE, HOJE)).toBe("hoje");
  });

  it("classifica como semana quando a data é hoje+1", () => {
    expect(classificarLembrete(somarDias(HOJE, 1), HOJE)).toBe("semana");
  });

  it("classifica como semana quando a data é hoje+7", () => {
    expect(classificarLembrete(somarDias(HOJE, 7), HOJE)).toBe("semana");
  });

  it("classifica como futuro quando a data é hoje+8", () => {
    expect(classificarLembrete(somarDias(HOJE, 8), HOJE)).toBe("futuro");
  });

  it("classifica corretamente na virada de mês", () => {
    const hojeFimDeMes = "2026-11-30";
    expect(classificarLembrete("2026-12-01", hojeFimDeMes)).toBe("semana");
    expect(classificarLembrete("2026-11-29", hojeFimDeMes)).toBe("atrasada");
  });

  it("classifica corretamente na virada de ano", () => {
    const hojeFimDeAno = "2026-12-31";
    expect(classificarLembrete("2027-01-01", hojeFimDeAno)).toBe("semana");
    expect(classificarLembrete("2027-01-07", hojeFimDeAno)).toBe("semana");
    expect(classificarLembrete("2027-01-08", hojeFimDeAno)).toBe("futuro");
  });
});

describe("somarDias", () => {
  it("soma dias dentro do mesmo mês", () => {
    expect(somarDias("2026-11-12", 3)).toBe("2026-11-15");
  });

  it("soma dias com virada de mês", () => {
    expect(somarDias("2026-11-28", 5)).toBe("2026-12-03");
  });

  it("soma dias com virada de ano", () => {
    expect(somarDias("2026-12-29", 5)).toBe("2027-01-03");
  });
});
