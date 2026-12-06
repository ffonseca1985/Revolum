import type { ButtonHTMLAttributes } from "react";

export interface OptionProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "aria-pressed"> {
  selected?: boolean;
}

/**
 * One answer choice: a full-width button. The selected state is announced with `aria-pressed`
 * and shown with a border and a check mark, never by color alone.
 */
export function Option({ selected = false, className, children, type = "button", ...props }: OptionProps) {
  return (
    <button
      type={type}
      aria-pressed={selected}
      className={
        "flex min-h-touch w-full items-center gap-3 rounded-xl border-2 px-4 py-3 text-left text-lg " +
        (selected ? "border-primary bg-primary-soft font-semibold" : "border-line bg-surface hover:bg-primary-soft") +
        (className ? ` ${className}` : "")
      }
      {...props}
    >
      <span aria-hidden="true" className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border-2 border-current">
        {selected ? "✓" : ""}
      </span>
      <span>{children}</span>
    </button>
  );
}
