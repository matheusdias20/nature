"use client";

import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  browserLocalPersistence,
  browserSessionPersistence,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
} from "firebase/auth";
import Image from "next/image";
import { auth } from "@/lib/firebase";
import { useAuth } from "@/components/consultora/AuthProvider";
import Logo from "@/components/Logo";
import Button from "@/components/Button";
import IconeSeta from "@/components/IconeSeta";

function IconeEmailMobile({ className = "" }: { className?: string }) {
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
      className={className}
    >
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M4 7l8 6 8-6" />
    </svg>
  );
}

function IconeOlho({
  visivel,
  className = "",
}: {
  visivel: boolean;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {visivel ? (
        <>
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
          <path d="M3 3l18 18" />
        </>
      ) : (
        <>
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
        </>
      )}
    </svg>
  );
}

const MENSAGENS_ERRO: Record<string, string> = {
  "auth/invalid-credential": "E-mail ou senha incorretos. Tente de novo.",
  "auth/wrong-password": "E-mail ou senha incorretos. Tente de novo.",
  "auth/user-not-found": "E-mail ou senha incorretos. Tente de novo.",
  "auth/invalid-email": "Digite um e-mail válido.",
  "auth/too-many-requests":
    "Muitas tentativas. Aguarde alguns minutos e tente de novo.",
  "auth/network-request-failed":
    "Sem conexão. Verifique a internet e tente de novo.",
};

function mensagemDeErro(erro: unknown): string {
  const codigo =
    erro && typeof erro === "object" && "code" in erro
      ? String((erro as { code: unknown }).code)
      : "";

  const mensagemConhecida = MENSAGENS_ERRO[codigo];
  if (!mensagemConhecida) {
    console.error(codigo || erro);
  }

  return mensagemConhecida ?? "Não foi possível entrar. Tente de novo.";
}

export default function Login() {
  const router = useRouter();
  const { usuario, carregando } = useAuth();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [senhaVisivel, setSenhaVisivel] = useState(false);
  const [manterConectada, setManterConectada] = useState(false);
  const [enviando, setEnviando] = useState(false);
  const [mensagem, setMensagem] = useState<string | null>(null);
  const [mensagemTipo, setMensagemTipo] = useState<"erro" | "info">("erro");

  useEffect(() => {
    if (!carregando && usuario) {
      router.replace("/painel");
    }
  }, [carregando, usuario, router]);

  async function entrar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    setMensagem(null);
    setEnviando(true);

    try {
      await setPersistence(
        auth,
        manterConectada ? browserLocalPersistence : browserSessionPersistence,
      );
      await signInWithEmailAndPassword(auth, email, senha);
      router.push("/painel");
    } catch (erro) {
      setMensagemTipo("erro");
      setMensagem(mensagemDeErro(erro));
      setEnviando(false);
    }
  }

  async function esqueciSenha() {
    if (!email) {
      setMensagemTipo("info");
      setMensagem("Digite seu e-mail acima para receber o link.");
      return;
    }

    try {
      await sendPasswordResetEmail(auth, email);
    } catch {
      // A mesma mensagem é mostrada independente do resultado, para não revelar quais e-mails existem.
    }

    setMensagemTipo("info");
    setMensagem(
      "Se esse e-mail estiver cadastrado, enviamos um link para criar uma nova senha.",
    );
  }

  if (carregando || usuario) {
    return <div className="min-h-screen bg-creme" />;
  }

  return (
    <>
    <div className="hidden min-h-screen flex-col gap-5 bg-creme p-5 md:flex lg:flex-row lg:items-stretch">
      <section className="relative flex flex-col gap-8 overflow-hidden rounded-[44px] bg-salvia p-8 text-creme sm:p-12 lg:basis-[58%] lg:flex-none lg:justify-between lg:rounded-4xl lg:p-[clamp(32px,3.9vw,56px)]">
        <Image
          src="/logo/icone-folha-creme.svg"
          alt=""
          aria-hidden="true"
          width={522}
          height={560}
          className="pointer-events-none absolute -top-16 -right-16 z-0 hidden h-140 w-auto rotate-12 opacity-[0.07] lg:block"
        />

        <Link
          href="/"
          aria-label="Naturê, página pública"
          className="relative z-10 inline-flex self-start"
        >
          <Logo
            variante="claro"
            largura={200}
            className="w-35 lg:w-[clamp(150px,13.9vw,200px)]"
          />
        </Link>

        <div className="relative z-10 hidden flex-col gap-5 lg:flex lg:max-w-130">
          <span className="self-start rounded-full border border-salvia-clara px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia-clara uppercase">
            Área da consultora
          </span>
          <h2 className="m-0 font-titulo text-5xl leading-[1.02] font-normal tracking-tight lg:text-[clamp(48px,5vw,88px)]">
            Para quem ligar hoje?
          </h2>
          <p className="m-0 text-lg text-salvia-clara lg:text-[clamp(16px,1.39vw,20px)]">
            Entre para ver suas clientes, pedidos e os lembretes de recompra
            da semana.
          </p>
        </div>
      </section>

      <main className="flex flex-1 items-center justify-center p-6">
        <form
          onSubmit={entrar}
          className="flex w-full max-w-130 flex-col gap-5.5 rounded-[36px] border border-borda bg-white p-10 lg:rounded-4xl lg:p-[clamp(28px,3.33vw,48px)]"
        >
          <div className="flex flex-col gap-2">
            <h1 className="m-0 font-titulo text-4xl leading-[1.05] font-normal tracking-tight text-salvia lg:text-[clamp(30px,3.06vw,44px)]">
              Entrar
            </h1>
            <p className="m-0 text-texto-secundario">
              Acesso exclusivo da consultora.
            </p>
          </div>

          <label className="flex flex-col gap-2 font-medium text-salvia" htmlFor="email">
            E-mail
            <input
              id="email"
              type="email"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
              autoComplete="email"
              placeholder="rose@email.com"
              required
              className="min-h-13 rounded-full border-[1.5px] border-borda bg-creme px-5 font-normal text-foreground lg:min-h-[clamp(48px,4.17vw,60px)] lg:text-[clamp(15px,1.18vw,17px)]"
            />
          </label>

          <label className="flex flex-col gap-2 font-medium text-salvia" htmlFor="senha">
            Senha
            <span className="relative block">
              <input
                id="senha"
                type={senhaVisivel ? "text" : "password"}
                value={senha}
                onChange={(evento) => setSenha(evento.target.value)}
                autoComplete="current-password"
                placeholder="Sua senha"
                required
                className="min-h-13 w-full rounded-full border-[1.5px] border-borda bg-creme px-5 pr-14 font-normal text-foreground lg:min-h-[clamp(48px,4.17vw,60px)] lg:text-[clamp(15px,1.18vw,17px)]"
              />
              <button
                type="button"
                onClick={() => setSenhaVisivel((visivel) => !visivel)}
                aria-label={senhaVisivel ? "Ocultar senha" : "Mostrar senha"}
                aria-pressed={senhaVisivel}
                className="absolute top-1/2 right-1 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center text-texto-secundario"
              >
                <IconeOlho visivel={senhaVisivel} />
              </button>
            </span>
          </label>

          <div className="flex items-center justify-between gap-3 text-[15px] lg:text-base">
            <label className="flex items-center gap-2.5 text-salvia">
              <input
                type="checkbox"
                checked={manterConectada}
                onChange={(evento) => setManterConectada(evento.target.checked)}
              />
              Manter conectada
            </label>
            <button
              type="button"
              onClick={esqueciSenha}
              className="text-terracota-texto"
            >
              Esqueci a senha
            </button>
          </div>

          <Button
            type="submit"
            disabled={enviando}
            className="min-h-14 gap-2 lg:min-h-[clamp(48px,4.17vw,60px)] lg:text-[clamp(15px,1.18vw,17px)]"
          >
            {enviando ? "Entrando..." : "Entrar no painel"}
            {!enviando && <IconeSeta />}
          </Button>

          {mensagem && (
            <p
              aria-live="polite"
              className={`m-0 rounded-[20px] px-4.5 py-3 text-sm ${
                mensagemTipo === "erro"
                  ? "bg-argila text-terracota-texto"
                  : "bg-salvia-clara text-salvia"
              }`}
            >
              {mensagem}
            </p>
          )}

          <Link href="/" className="self-center text-[15px] lg:text-base">
            Voltar para a página pública
          </Link>
        </form>
      </main>
    </div>

    <div className="flex min-h-svh flex-col gap-3 bg-creme p-3 md:hidden">
      <section className="flex flex-none flex-col gap-4 rounded-4xl bg-salvia p-5 pb-5.5 text-creme">
        <Link
          href="/"
          aria-label="Naturê, página pública"
          className="inline-flex self-start"
        >
          <Logo variante="claro" largura={112} />
        </Link>

        <div className="flex flex-col gap-2.5">
          <span className="self-start rounded-full border border-salvia-clara px-3 py-1.5 text-[11px] font-medium tracking-[0.08em] text-salvia-clara uppercase">
            Área da consultora
          </span>
          <h2 className="m-0 font-titulo text-[30px] leading-[1.08] font-normal tracking-tight text-creme [@media(min-height:720px)]:text-[36px]">
            Para quem ligar hoje?
          </h2>
          <p className="m-0 hidden text-[15px] text-salvia-clara [@media(min-height:720px)]:block">
            Entre para ver suas clientes, pedidos e os lembretes de recompra
            da semana.
          </p>
        </div>
      </section>

      <form
        onSubmit={entrar}
        className="flex min-h-0 flex-1 flex-col gap-3.5 rounded-4xl border border-borda bg-white p-6"
      >
        <div className="flex flex-col gap-3">
          <h1 className="m-0 font-titulo text-[34px] leading-[1.02] font-normal tracking-tight text-salvia">
            Entrar
          </h1>
          <p className="m-0 text-[15px] text-texto-secundario">
            Acesso exclusivo da consultora.
          </p>
        </div>

        {mensagem && (
          <p
            role={mensagemTipo === "erro" ? "alert" : undefined}
            aria-live="polite"
            className="m-0 rounded-[20px] px-4 py-3 text-sm"
            style={
              mensagemTipo === "erro"
                ? { backgroundColor: "var(--color-argila)", color: "var(--color-argila-texto)" }
                : { backgroundColor: "var(--color-salvia-clara)", color: "var(--color-salvia)" }
            }
          >
            {mensagem}
          </p>
        )}

        <label
          className="mt-2 flex flex-col gap-1.5 text-[15px] font-medium text-salvia"
          htmlFor="email-mobile"
        >
          E-mail
          <span className="relative flex items-center">
            <IconeEmailMobile className="pointer-events-none absolute left-4.5 text-texto-secundario" />
            <input
              id="email-mobile"
              type="email"
              value={email}
              onChange={(evento) => setEmail(evento.target.value)}
              autoComplete="email"
              placeholder="rose@email.com"
              required
              className="campo-autofill-creme min-h-13 w-full rounded-full border-[1.5px] border-borda bg-creme pr-5 pl-11.5 font-normal text-foreground"
            />
          </span>
        </label>

        <label
          className="flex flex-col gap-1.5 text-[15px] font-medium text-salvia"
          htmlFor="senha-mobile"
        >
          Senha
          <span className="relative flex items-center">
            <input
              id="senha-mobile"
              type={senhaVisivel ? "text" : "password"}
              value={senha}
              onChange={(evento) => setSenha(evento.target.value)}
              autoComplete="current-password"
              placeholder="Sua senha"
              required
              className="campo-autofill-creme min-h-13 w-full rounded-full border-[1.5px] border-borda bg-creme pr-13 pl-5 font-normal text-foreground"
            />
            <button
              type="button"
              onClick={() => setSenhaVisivel((visivel) => !visivel)}
              aria-label={senhaVisivel ? "Ocultar senha" : "Mostrar senha"}
              aria-pressed={senhaVisivel}
              className="absolute right-1 flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-texto-secundario"
            >
              <IconeOlho visivel={senhaVisivel} />
            </button>
          </span>
        </label>

        <div className="flex items-center justify-between gap-2 text-[15px] whitespace-nowrap">
          <label className="flex min-h-11 items-center gap-2.5 text-texto-secundario">
            <input
              type="checkbox"
              checked={manterConectada}
              onChange={(evento) => setManterConectada(evento.target.checked)}
            />
            Manter conectada
          </label>
          <button
            type="button"
            onClick={esqueciSenha}
            className="flex min-h-11 items-center text-terracota-texto"
          >
            Esqueci a senha
          </button>
        </div>

        <Button
          type="submit"
          disabled={enviando}
          className="min-h-14 w-full justify-center gap-2 rounded-full px-9 font-medium"
        >
          {enviando ? "Entrando..." : "Entrar no painel"}
          {!enviando && <IconeSeta />}
        </Button>

        <Link
          href="/"
          className="mt-0.5 flex min-h-11 items-center self-center text-[15px]"
        >
          Voltar para a página pública
        </Link>
      </form>
    </div>
    </>
  );
}
