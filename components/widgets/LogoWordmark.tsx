import { cn } from "@/lib/cn";
import { assetPath } from "@/lib/assets";

type LogoWordmarkProps = {
  size?: "sm" | "md" | "lg" | "hero";
  className?: string;
  alt?: string;
};

const heights: Record<NonNullable<LogoWordmarkProps["size"]>, string> = {
  sm: "h-12",
  md: "h-14",
  lg: "h-16",
  hero: "h-16 sm:h-20",
};

export function LogoWordmark({ size = "md", className, alt = "Зелёная Горка" }: LogoWordmarkProps) {
  return (
    <img
      src={assetPath("/images/brand/logo-wordmark.svg")}
      alt={alt}
      width={280}
      height={80}
      loading="eager"
      decoding="async"
      className={cn("w-auto", heights[size], className)}
    />
  );
}
