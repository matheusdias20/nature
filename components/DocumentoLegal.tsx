import Nav from "@/components/vitrine/Nav";
import Button from "@/components/Button";
import IconeSeta from "@/components/IconeSeta";
import type { DocumentoLegalDados } from "@/lib/legal";

export default function DocumentoLegal({
  dados,
}: {
  dados: DocumentoLegalDados;
}) {
  return (
    <>
      <section className="mx-auto max-w-330 px-5 pt-5">
        <div className="flex flex-col gap-14 rounded-[44px] bg-salvia-clara px-7 pt-7 pb-10 sm:px-10 sm:pt-10 sm:pb-14">
          <Nav />

          <div className="flex max-w-190 flex-col gap-4">
            <span className="self-start rounded-full border border-salvia px-3.5 py-1.5 text-xs font-medium tracking-[0.08em] text-salvia uppercase">
              {dados.etiqueta}
            </span>
            <h1 className="m-0 font-titulo text-[42px] leading-none font-normal tracking-tight text-salvia md:text-7xl">
              {dados.titulo}
            </h1>
            <p className="m-0 text-lg text-texto-secundario">
              {dados.subtitulo}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-330 px-5 pt-16 sm:pt-22">
        <div className="flex flex-col items-start gap-5 lg:flex-row">
          <aside className="flex w-full flex-col gap-1 rounded-[36px] bg-areia px-4 py-6 lg:sticky lg:top-5 lg:w-75 lg:shrink-0">
            <span className="px-4 pb-3 text-xs font-medium tracking-[0.08em] text-texto-secundario uppercase">
              Neste documento
            </span>
            {dados.secoes.map((secao, indice) => (
              <a
                key={secao.numero}
                href={`#s${indice + 1}`}
                className={`flex min-h-11 items-center gap-3 rounded-full px-4 text-[15px] text-foreground no-underline ${
                  indice === 0 ? "bg-creme font-medium" : ""
                }`}
              >
                <span className="text-[13px] font-medium text-terracota-texto">
                  {secao.numero}
                </span>
                {secao.titulo}
              </a>
            ))}
            <Button
              variante="contorno"
              href={dados.linkOutroDocumento.href}
              className="mt-4 min-h-12 w-full justify-between gap-2 rounded-full px-5 text-[15px] font-medium md:w-auto"
            >
              {dados.linkOutroDocumento.rotulo}
              <IconeSeta />
            </Button>
          </aside>

          <article className="min-w-0 flex-1 rounded-[36px] border border-borda bg-white p-6 sm:p-9 lg:p-14">
            <div className="mb-9 rounded-[20px] bg-salvia-clara px-5 py-3.5 text-[15px] text-salvia">
              {dados.versao}
            </div>

            {dados.secoes.map((secao, indice) => (
              <div
                key={secao.numero}
                id={`s${indice + 1}`}
                className={`flex flex-col gap-3 ${indice === 0 ? "" : "mt-9"}`}
              >
                <h2 className="m-0 font-titulo text-[24px] leading-[1.2] font-medium text-salvia md:text-[28px]">
                  <span className="mr-3 text-lg text-terracota-texto">
                    {secao.numero}
                  </span>
                  {secao.titulo}
                </h2>
                {secao.paragrafos.map((paragrafo, indiceParagrafo) => (
                  <p
                    key={indiceParagrafo}
                    className="m-0 leading-[1.7] text-foreground"
                  >
                    {paragrafo}
                  </p>
                ))}
              </div>
            ))}

            <div className="mt-11 rounded-[28px] bg-ocre px-7 py-6 text-[15px] leading-[1.6] text-foreground">
              <strong className="font-medium">{dados.aviso.destaque}</strong>{" "}
              {dados.aviso.texto}
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
