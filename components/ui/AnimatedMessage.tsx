"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type AnimatedMessageProps = {
  message?: string;
  visible?: boolean;
  children?: ReactNode;
  id?: string;
  role?: "alert" | "status";
  className?: string;
};

const TRANSITION_DURATION_MS = 200;

export function AnimatedMessage({
  message,
  visible,
  children,
  id,
  role,
  className,
}: AnimatedMessageProps) {
  const isVisible = visible ?? (Boolean(message) || children !== undefined);
  const activeContent = children ?? message;
  const lastContentRef = useRef<ReactNode>(activeContent);
  const [isPresent, setIsPresent] = useState(isVisible);
  const [isExpanded, setIsExpanded] = useState(isVisible);

  if (isVisible) {
    lastContentRef.current = activeContent;
  }

  useEffect(() => {
    if (isVisible) {
      setIsPresent(true);
      const frame = window.requestAnimationFrame(() => setIsExpanded(true));
      return () => window.cancelAnimationFrame(frame);
    }

    setIsExpanded(false);
    const timeout = window.setTimeout(() => setIsPresent(false), TRANSITION_DURATION_MS);
    return () => window.clearTimeout(timeout);
  }, [isVisible]);

  const displayedContent = isVisible ? activeContent : isPresent ? lastContentRef.current : null;

  if (!isVisible && !isPresent) {
    return null;
  }

  return (
    <div
      className={cn(
        "grid transition-[grid-template-rows,opacity] duration-200 ease-out motion-reduce:transition-none",
        isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
      )}
      aria-hidden={!isVisible}
    >
      <div className="min-h-0 overflow-hidden">
        <div id={id} role={isVisible ? role : undefined} className={className}>
          {displayedContent}
        </div>
      </div>
    </div>
  );
}
