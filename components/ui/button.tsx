import Link from "next/link";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "danger" | "light" | "outline";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-flow-blue text-white shadow-lg shadow-blue-900/15 hover:bg-blue-700",
  secondary: "bg-flow-navy text-white shadow-lg shadow-slate-950/20 hover:bg-slate-950",
  danger: "bg-flow-red text-white shadow-lg shadow-red-900/15 hover:bg-red-700",
  light: "bg-white text-flow-navy shadow-lg shadow-slate-900/10 hover:bg-flow-cloud",
  outline: "border border-slate-200 bg-white text-flow-navy hover:border-flow-blue hover:text-flow-blue"
};

const sizes: Record<Size, string> = {
  sm: "min-h-10 px-4 text-sm",
  md: "min-h-11 px-5 text-sm",
  lg: "min-h-12 px-6 text-base"
};

type BaseProps = {
  children: ReactNode;
  className?: string;
  size?: Size;
  variant?: Variant;
};

type LinkButtonProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type NativeButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: never;
  };

export function Button({
  children,
  className,
  href,
  size = "md",
  variant = "primary",
  ...props
}: LinkButtonProps | NativeButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-extrabold tracking-normal transition duration-200 hover:-translate-y-0.5 focus-visible:outline-flow-cyan disabled:pointer-events-none disabled:opacity-60",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes} {...(props as AnchorHTMLAttributes<HTMLAnchorElement>)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...(props as ButtonHTMLAttributes<HTMLButtonElement>)}>
      {children}
    </button>
  );
}
