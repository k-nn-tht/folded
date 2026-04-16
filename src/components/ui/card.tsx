import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function Card({
  children,
  className
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("rounded-[28px] border border-ink/10 bg-white p-6 shadow-panel", className)}>{children}</div>;
}
