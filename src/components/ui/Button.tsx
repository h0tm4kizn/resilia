import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  onClick?: () => void;
  light?: boolean;
  href?: string;
};

export default function Button({
  children,
  onClick,
  light = false,
  href,
}: ButtonProps) {
  const className = `btn ${light ? "btn-light" : ""}`;
  return href ? (
    <a className={className} href={href}>
      {children}
    </a>
  ) : (
    <button type="button" className={className} onClick={onClick}>
      {children}
    </button>
  );
}
