"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { formatarDataBR, hojeSaoPaulo } from "@/lib/datas";

type CampoDataProps = {
  valor: string;
  onChange: (valor: string) => void;
  max?: string;
  id?: string;
  "aria-label"?: string;
};

const DIAS_SEMANA = ["D", "S", "T", "Q", "Q", "S", "S"];

function partes(data: string): { ano: number; mes: number; dia: number } {
  const [ano, mes, dia] = data.split("-").map(Number);
  return { ano, mes, dia };
}

function paraTexto(ano: number, mes: number, dia: number): string {
  return `${ano.toString().padStart(4, "0")}-${mes.toString().padStart(2, "0")}-${dia
    .toString()
    .padStart(2, "0")}`;
}

function nomeMesAno(ano: number, mes: number): string {
  const nome = new Intl.DateTimeFormat("pt-BR", { month: "long" }).format(
    new Date(ano, mes - 1, 1),
  );
  return `${nome} de ${ano}`;
}

function diasNoMes(ano: number, mes: number): number {
  return new Date(ano, mes, 0).getDate();
}

function diaDaSemanaInicial(ano: number, mes: number): number {
  return new Date(ano, mes - 1, 1).getDay();
}

function IconeCalendario() {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3.5" y="5" width="17" height="15" rx="3" />
      <path d="M3.5 10h17M8 3v4M16 3v4" />
    </svg>
  );
}

function IconeSetaMes({ direcao }: { direcao: "esquerda" | "direita" }) {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {direcao === "esquerda" ? <path d="M15 6l-6 6 6 6" /> : <path d="M9 6l6 6-6 6" />}
    </svg>
  );
}

export default function CampoData({
  valor,
  onChange,
  max,
  id,
  "aria-label": ariaLabel,
}: CampoDataProps) {
  const maximo = max ?? hojeSaoPaulo();
  const [aberto, setAberto] = useState(false);
  const [posicao, setPosicao] = useState<"cima" | "baixo">("cima");
  const [deslocamentoX, setDeslocamentoX] = useState(0);

  const referencia = valor || maximo;
  const [mesVisivel, setMesVisivel] = useState(() => {
    const p = partes(referencia);
    return { ano: p.ano, mes: p.mes };
  });

  const raizRef = useRef<HTMLDivElement>(null);
  const botaoRef = useRef<HTMLButtonElement>(null);

  function alternarAberto() {
    if (aberto) {
      setAberto(false);
      return;
    }

    const p = partes(referencia);
    setMesVisivel({ ano: p.ano, mes: p.mes });
    if (botaoRef.current) {
      const retangulo = botaoRef.current.getBoundingClientRect();
      setPosicao(retangulo.top >= 400 ? "cima" : "baixo");

      const larguraPopup = Math.min(310, window.innerWidth - 16);
      const maximoEsquerda = window.innerWidth - larguraPopup - 8;
      const esquerdaFinal = Math.max(8, Math.min(retangulo.left, maximoEsquerda));
      setDeslocamentoX(esquerdaFinal - retangulo.left);
    }
    setAberto(true);
  }

  useEffect(() => {
    if (!aberto) return;

    function aoClicarFora(evento: MouseEvent) {
      if (raizRef.current && !raizRef.current.contains(evento.target as Node)) {
        setAberto(false);
      }
    }
    function aoTeclarEsc(evento: globalThis.KeyboardEvent) {
      if (evento.key === "Escape") {
        evento.preventDefault();
        setAberto(false);
        botaoRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", aoClicarFora);
    document.addEventListener("keydown", aoTeclarEsc);
    return () => {
      document.removeEventListener("mousedown", aoClicarFora);
      document.removeEventListener("keydown", aoTeclarEsc);
    };
  }, [aberto]);

  const maximoPartes = partes(maximo);
  const mesMaximo = maximoPartes.ano * 12 + maximoPartes.mes;
  const mesAtualIndice = mesVisivel.ano * 12 + mesVisivel.mes;
  const podeAvancar = mesAtualIndice < mesMaximo;

  function mesAnterior() {
    setMesVisivel((atual) =>
      atual.mes === 1
        ? { ano: atual.ano - 1, mes: 12 }
        : { ano: atual.ano, mes: atual.mes - 1 },
    );
  }

  function proximoMes() {
    if (!podeAvancar) return;
    setMesVisivel((atual) =>
      atual.mes === 12
        ? { ano: atual.ano + 1, mes: 1 }
        : { ano: atual.ano, mes: atual.mes + 1 },
    );
  }

  function escolherDia(dia: number) {
    const texto = paraTexto(mesVisivel.ano, mesVisivel.mes, dia);
    if (texto > maximo) return;
    onChange(texto);
    setAberto(false);
    botaoRef.current?.focus();
  }

  function escolherHoje() {
    onChange(maximo);
    setAberto(false);
    botaoRef.current?.focus();
  }

  function aoTeclarGrade(evento: ReactKeyboardEvent<HTMLDivElement>) {
    if (
      evento.key !== "ArrowRight" &&
      evento.key !== "ArrowLeft" &&
      evento.key !== "ArrowUp" &&
      evento.key !== "ArrowDown"
    ) {
      return;
    }

    const alvo = evento.target as HTMLElement;
    if (!alvo.hasAttribute("data-dia")) return;
    evento.preventDefault();

    const passos: Record<string, number> = {
      ArrowRight: 1,
      ArrowLeft: -1,
      ArrowDown: 7,
      ArrowUp: -7,
    };
    const botoes = Array.from(
      (evento.currentTarget as HTMLDivElement).querySelectorAll<HTMLButtonElement>(
        "[data-dia]:not(:disabled)",
      ),
    );
    const indiceAtual = botoes.indexOf(alvo as HTMLButtonElement);
    const proximo = botoes[indiceAtual + passos[evento.key]];
    proximo?.focus();
  }

  const totalDias = diasNoMes(mesVisivel.ano, mesVisivel.mes);
  const offset = diaDaSemanaInicial(mesVisivel.ano, mesVisivel.mes);
  const celulas: (number | null)[] = [
    ...Array.from({ length: offset }, () => null),
    ...Array.from({ length: totalDias }, (_, indice) => indice + 1),
  ];

  return (
    <div ref={raizRef} className="relative">
      <button
        ref={botaoRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={aberto}
        aria-label={ariaLabel}
        onClick={alternarAberto}
        className="flex h-13.5 w-full items-center justify-between rounded-2xl border-[1.5px] border-borda-campo bg-creme px-4 text-base text-foreground"
      >
        <span>{valor ? formatarDataBR(valor) : "dd/mm/aaaa"}</span>
        <span className="text-salvia">
          <IconeCalendario />
        </span>
      </button>

      {aberto && (
        <div
          role="dialog"
          aria-label="Escolher data"
          style={{ transform: deslocamentoX ? `translateX(${deslocamentoX}px)` : undefined }}
          className={`absolute left-0 z-50 w-[min(310px,calc(100vw-1rem))] rounded-3xl border border-borda bg-white p-4 shadow-[0_12px_28px_-12px_rgba(31,42,36,0.25)] ${
            posicao === "cima" ? "bottom-[calc(100%+8px)]" : "top-[calc(100%+8px)]"
          }`}
        >
          <div className="mb-3 flex items-center justify-between">
            <button
              type="button"
              onClick={mesAnterior}
              aria-label="Mês anterior"
              className="flex h-11 w-11 items-center justify-center rounded-full text-salvia hover:bg-salvia-clara md:h-10 md:w-10"
            >
              <IconeSetaMes direcao="esquerda" />
            </button>
            <span className="font-titulo text-lg text-salvia">
              {nomeMesAno(mesVisivel.ano, mesVisivel.mes)}
            </span>
            <button
              type="button"
              onClick={proximoMes}
              disabled={!podeAvancar}
              aria-label="Próximo mês"
              className="flex h-11 w-11 items-center justify-center rounded-full text-salvia hover:bg-salvia-clara disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent md:h-10 md:w-10"
            >
              <IconeSetaMes direcao="direita" />
            </button>
          </div>

          <div className="mb-1 grid grid-cols-7 text-center text-xs font-medium text-texto-secundario uppercase">
            {DIAS_SEMANA.map((dia, indice) => (
              <span key={indice} className="py-1.5">
                {dia}
              </span>
            ))}
          </div>

          <div
            onKeyDown={aoTeclarGrade}
            className="grid grid-cols-7 place-items-center gap-y-1"
          >
            {celulas.map((dia, indice) => {
              if (dia === null) return <span key={`vazio-${indice}`} />;

              const texto = paraTexto(mesVisivel.ano, mesVisivel.mes, dia);
              const ehHoje = texto === maximo;
              const ehSelecionado = texto === valor;
              const ehFuturo = texto > maximo;

              return (
                <button
                  key={texto}
                  type="button"
                  data-dia
                  disabled={ehFuturo}
                  onClick={() => escolherDia(dia)}
                  aria-current={ehHoje ? "date" : undefined}
                  aria-pressed={ehSelecionado}
                  className={`flex h-10 w-10 items-center justify-center rounded-full text-[15px] ${
                    ehSelecionado
                      ? "bg-salvia font-medium text-creme"
                      : ehHoje
                        ? "border-[1.5px] border-terracota text-foreground"
                        : ehFuturo
                          ? "cursor-not-allowed text-foreground opacity-30"
                          : "text-foreground hover:bg-salvia-clara"
                  }`}
                >
                  {dia}
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-borda pt-3">
            <button
              type="button"
              onClick={escolherHoje}
              className="text-[15px] font-medium text-terracota-texto"
            >
              Hoje
            </button>
            <button
              type="button"
              onClick={() => {
                setAberto(false);
                botaoRef.current?.focus();
              }}
              className="text-[15px] text-texto-secundario"
            >
              Fechar
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
