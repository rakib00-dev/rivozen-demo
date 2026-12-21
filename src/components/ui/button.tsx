"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant =
  | "default"
  | "btn"
  | "outline"
  | "secondary"
  | "ghost"
  | "destructive"
  | "link";

type ButtonSize = "default" | "sm" | "lg" | "icon";

const variantClasses: Record<ButtonVariant, string> = {
  default:
    "bg-primary text-primary-foreground shadow-sm shadow-primary/20 hover:brightness-95 active:scale-[0.98]",
  btn:
    "bg-primary text-primary-foreground shadow-sm shadow-primary/20 hover:brightness-95 hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98]",
  outline:
    "border border-border bg-card text-foreground hover:border-foreground/25 hover:bg-secondary/70 active:scale-[0.98]",
  secondary:
    "bg-secondary text-secondary-foreground hover:bg-secondary/80 active:scale-[0.98]",
  ghost:
    "text-foreground hover:bg-secondary/80 active:scale-[0.98]",
  destructive:
    "bg-destructive text-white hover:bg-destructive/90 active:scale-[0.98]",
  link:
    "text-foreground underline-offset-4 hover:text-primary-ink hover:underline px-0 py-0 h-auto",
};

const sizeClasses: Record<ButtonSize, string> = {
  default: "h-11 px-6 py-2.5 text-sm",
  sm: "h-9 px-4 py-2 text-xs",
  lg: "h-12 px-7 py-3 text-base",
  icon: "h-10 w-10 p-0",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
}

export function Button({
  className,
  variant = "default",
  size = "default",
  href,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = cn(
    "group inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl font-medium whitespace-nowrap transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] disabled:pointer-events-none disabled:opacity-50",
    variant === "link" ? "" : sizeClasses[size],
    variantClasses[variant],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
