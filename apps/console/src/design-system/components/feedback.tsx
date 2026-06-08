import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function FormError({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "text-sm text-danger bg-danger-subtle border border-danger/30 rounded-lg px-3 py-2",
        className,
      )}
    >
      {children}
    </div>
  );
}
