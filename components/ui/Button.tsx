import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost";
type Size = "default" | "compact" | "icon" | "h12";

const base =
  "btn-lift inline-flex items-center justify-center gap-2 rounded-xl font-display font-semibold transition motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:pointer-events-none disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-dark text-white hover:bg-brand dark:bg-brand-light dark:text-[#14210B] dark:hover:bg-brand",
  secondary:
    "border border-line-light bg-surface text-bark hover:border-brand/40 dark:border-line-dark dark:bg-dark-card dark:text-sand dark:hover:border-brand-light/40",
  ghost: "text-bark hover:bg-brand/10 dark:text-sand dark:hover:bg-brand/20",
};

const sizes: Record<Size, string> = {
  default: "min-h-11 px-4 py-2 text-sm",
  compact: "min-h-11 px-3 text-sm",
  icon: "size-11 p-0",
  h12: "min-h-12 w-full px-4 py-3 text-base",
};

export function buttonVariants({
  variant = "primary",
  size = "default",
}: {
  variant?: Variant;
  size?: Size;
} = {}) {
  return cn(base, variants[variant], sizes[size]);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
  loading?: boolean;
};

export function Button({
  variant = "primary",
  size = "default",
  loading = false,
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading ? (
        <svg className="size-4 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle
            className="opacity-25"
            cx="12"
            cy="12"
            r="10"
            stroke="currentColor"
            strokeWidth="4"
          />
          <path
            className="opacity-75"
            fill="currentColor"
            d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
          />
        </svg>
      ) : null}
      {children}
    </button>
  );
}
