import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

type RevealOnLoadProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export function RevealOnLoad({ children, className, delay = 0 }: RevealOnLoadProps) {
  return (
    <div className={cn("load-reveal", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}
