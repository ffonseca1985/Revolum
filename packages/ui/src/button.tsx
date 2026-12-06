import type { ButtonHTMLAttributes } from "react";

export type ButtonVariant = "primary" | "secondary" | "help" | "quiet";

const BASE =
  "inline-flex min-h-touch min-w-touch items-center justify-center gap-2 rounded-xl px-5 py-3 text-lg font-semibold leading-tight " +
  "disabled:cursor-not-allowed disabled:opacity-60";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-primary text-on-primary hover:bg-primary-strong",
  secondary: "border-2 border-primary bg-surface text-primary hover:bg-primary-soft",
  help: "bg-help text-on-help hover:bg-help-strong",
  quiet: "bg-transparent text-primary underline underline-offset-4 hover:bg-primary-soft",
};

/** Class list of a button, for links that must look like one (`<a>` and Next `<Link>`). */
export function buttonClassName(variant: ButtonVariant = "primary", fullWidth = false): string {
  return `${BASE} ${VARIANTS[variant]}${fullWidth ? " w-full" : ""}`;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  fullWidth?: boolean;
}

/** Button with a 48 × 48 px minimum target (RF-07 CA1). Defaults to `type="button"`. */
export function Button({ variant = "primary", fullWidth = false, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={`${buttonClassName(variant, fullWidth)}${className ? ` ${className}` : ""}`} {...props} />;
}
