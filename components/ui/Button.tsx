import { clsx } from "clsx";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-grad-primary text-white shadow-[0_10px_30px_-10px_rgba(0,180,253,0.7)] hover:brightness-110 hover:-translate-y-0.5",
  outline:
    "border border-white/70 text-white hover:bg-white hover:text-[var(--color-bg)]",
  ghost:
    "text-[var(--color-accent)] hover:text-white",
};

const base =
  "font-mono uppercase tracking-wide text-[13px] md:text-[15px] inline-flex items-center justify-center gap-2 rounded-[10px] px-7 md:px-10 py-3 md:py-3.5 transition-all duration-300 will-change-transform select-none";

type Props = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
  href?: string;
} & Omit<ComponentProps<"button">, "ref">;

export function Button({
  variant = "primary",
  children,
  className,
  href,
  ...rest
}: Props) {
  const cls = clsx(base, styles[variant], className);
  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}

export function LinkArrow({
  children,
  href = "#",
  className,
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "group inline-flex items-center gap-2 font-mono uppercase text-sm tracking-wider text-[var(--color-accent)] hover:text-white transition-colors",
        className
      )}
    >
      <span className="border-b border-[var(--color-accent)] group-hover:border-white pb-0.5">
        {children}
      </span>
      <svg
        width="14"
        height="14"
        viewBox="0 0 14 14"
        fill="none"
        className="transition-transform group-hover:translate-x-1"
      >
        <path
          d="M1 7h12M8 2l5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </Link>
  );
}
