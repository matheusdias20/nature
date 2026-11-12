export const CURVA_SUAVE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

export const FOCO_BOTAO =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-salvia";

export const BOTAO_ESCURO = `transition-[transform,box-shadow,background-color] duration-300 ${CURVA_SUAVE} hover:-translate-y-0.5 hover:bg-[#3B5C49] hover:shadow-[0_10px_24px_-8px_rgba(47,74,58,0.45)] active:translate-y-0 active:scale-[0.97] ${FOCO_BOTAO}`;

export const BOTAO_CREME = `transition-[transform,background-color] duration-300 ${CURVA_SUAVE} hover:-translate-y-0.5 hover:bg-areia active:translate-y-0 active:scale-[0.97] ${FOCO_BOTAO}`;

export const CAMADA_CONTORNO = `absolute inset-0 -translate-x-full bg-salvia transition-transform duration-[350ms] ${CURVA_SUAVE} group-hover:translate-x-0`;

export const TEXTO_CONTORNO = `relative z-10 inline-flex items-center gap-2 transition-colors duration-300 ${CURVA_SUAVE} group-hover:text-creme`;

export const SETA_BOTAO = `transition-transform duration-300 ${CURVA_SUAVE} group-hover:translate-x-0.75`;
