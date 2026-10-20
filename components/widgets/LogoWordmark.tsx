import { cn } from "@/lib/cn";

type LogoWordmarkProps = {
  size?: "sm" | "md" | "lg";
  className?: string;
  alt?: string;
};

const heights: Record<NonNullable<LogoWordmarkProps["size"]>, string> = {
  sm: "h-8",
  md: "h-10",
  lg: "h-12",
};

export function LogoWordmark({ size = "md", className, alt = "Зелёная Горка" }: LogoWordmarkProps) {
  return (
    <img
      src="/brand/logo-wordmark.svg"
      alt={alt}
      width={280}
      height={48}
      loading="eager"
      decoding="async"
      className={cn("w-auto", heights[size], className)}
    />
  );
}
