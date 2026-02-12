import React from "react";

type TitleProps = {
  children: React.ReactNode;
  /**
   * Permite cambiar la etiqueta HTML del título.
   * Ej: "h1", "h2", "p", etc. Por defecto "h1".
   */
  as?: keyof JSX.IntrinsicElements;
  className?: string;
};

export function Title({ children, as: Component = "h1", className }: TitleProps) {
  return <Component className={className}>{children}</Component>;
}

