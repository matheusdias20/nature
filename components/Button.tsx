import Link from "next/link";
import type { KeyboardEventHandler, MouseEventHandler, ReactNode } from "react";

type Variante = "primario" | "contorno" | "claro" | "perigo-contorno" | "perigo";

const CLASSES_VARIANTE: Record<Variante, string> = {
  primario: "botao botao-primario",
  contorno: "botao botao-contorno",
  claro: "botao botao-claro",
  "perigo-contorno": "botao botao-perigo-contorno",
  perigo: "botao botao-perigo",
};

type ButtonProps = {
  variante?: Variante;
  className?: string;
  children: ReactNode;
  href?: string;
  type?: "button" | "submit";
  onClick?: MouseEventHandler;
  onKeyDown?: KeyboardEventHandler;
  disabled?: boolean;
  target?: string;
  rel?: string;
  "aria-label"?: string;
  "aria-pressed"?: boolean;
  "aria-expanded"?: boolean;
  "aria-controls"?: string;
};

export default function Button({
  variante = "primario",
  className = "",
  children,
  href,
  type = "button",
  onClick,
  onKeyDown,
  disabled,
  target,
  rel,
  ...aria
}: ButtonProps) {
  const classes = `${CLASSES_VARIANTE[variante]} ${className}`;

  if (href) {
    if (/^https?:\/\//.test(href)) {
      return (
        <a
          href={href}
          className={classes}
          onClick={onClick}
          target={target}
          rel={rel}
          {...aria}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} className={classes} onClick={onClick} {...aria}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      onKeyDown={onKeyDown}
      disabled={disabled}
      {...aria}
    >
      {children}
    </button>
  );
}
