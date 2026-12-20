import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "./Button.module.css";

type Variant = "primary" | "outline" | "inverse";
type Size = "md" | "lg";

type Common = { variant?: Variant; size?: Size; fullWidth?: boolean; className?: string; children: ReactNode };

/** Design-system button. With `href` it renders a link, otherwise a real <button>. */
export function Button(
  props: Common & ({ href: string } | (ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined })),
) {
  const { variant = "primary", size = "md", fullWidth, className, children } = props;
  const cls = [styles.btn, styles[variant], styles[size], fullWidth ? styles.full : "", className ?? ""]
    .filter(Boolean)
    .join(" ");
  if ("href" in props && props.href !== undefined) {
    return (
      <Link href={props.href} className={cls}>
        {children}
      </Link>
    );
  }
  const { variant: _v, size: _s, fullWidth: _f, className: _c, children: _ch, href: _h, ...rest } = props;
  void _v; void _s; void _f; void _c; void _ch; void _h;
  return (
    <button type="button" {...rest} className={cls}>
      {children}
    </button>
  );
}
