import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Badge({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-ink/10 bg-white px-3 py-1 text-xs font-medium text-slate shadow-sm",
        className
      )}
    >
      {children}
    </span>
  );
}
