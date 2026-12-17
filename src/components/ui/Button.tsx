import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "quiet";

const base =
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-semibold transition-[background-color,color,transform,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:translate-y-[1px] disabled:opacity-60 disabled:pointer-events-none";

const variants: Record<Variant, string> = {
  primary:
    "rounded-full bg-accent text-accent-ink hover:bg-accent-hover min-h-[3.25rem] px-7 text-[1.05rem] shadow-[0_1px_0_rgb(var(--shadow)/0.04),0_8px_24px_-12px_rgb(var(--shadow)/0.45)]",
  secondary:
    "rounded-full border-2 border-accent/70 text-accent hover:bg-accent-tint hover:border-accent min-h-[3.25rem] px-6 text-[1.05rem]",
  quiet:
    "text-accent underline decoration-1 underline-offset-[6px] hover:decoration-2 min-h-[2.75rem]",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
  ...rest
}: { href: string; variant?: Variant; className?: string; children: ReactNode } & Omit<
  ComponentProps<"a">,
  "href"
>) {
  const cls = buttonClass(variant, className);
  const external = /^(https?:|tel:|mailto:)/.test(href);
  if (external) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {children}
    </Link>
  );
}
