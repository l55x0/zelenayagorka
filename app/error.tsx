"use client";

import { ErrorFallback } from "@/components/widgets/ErrorFallback";

export default function Error({ retry }: { error: unknown; retry: () => void }) {
  return <ErrorFallback retry={retry} />;
}
