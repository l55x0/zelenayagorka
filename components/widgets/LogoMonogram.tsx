import { cn } from "@/lib/cn";

export function LogoMonogram({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "bg-brand-dark font-display dark:bg-brand-light grid size-10 shrink-0 place-items-center rounded-[24%] text-[22px] leading-none font-extrabold tracking-[-0.02em] text-white dark:text-[#14210B]",
        className,
      )}
    >
      ЗГ
    </span>
  );
}
