import type { ComponentProps, ReactNode } from "react";

import { cn } from "@/lib/utils";

import { statusToneClasses, type DesignStatusTone } from "../foundations/tokens";

interface StatusBadgeProps extends ComponentProps<"span"> {
  tone?: DesignStatusTone;
  pulse?: boolean;
  children: ReactNode;
}

export function StatusBadge({
  tone = "neutral",
  pulse = false,
  className,
  children,
  ...props
}: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full font-medium",
        statusToneClasses[tone],
        className,
      )}
      {...props}
    >
      {pulse && (
        <span
          aria-hidden="true"
          className="inline-block size-1.5 rounded-full bg-current animate-pulse"
        />
      )}
      {children}
    </span>
  );
}

export function RecordStatusBadge({
  archived,
  activeLabel = "active",
  archivedLabel = "archived",
}: {
  archived: boolean;
  activeLabel?: string;
  archivedLabel?: string;
}) {
  return (
    <StatusBadge tone={archived ? "neutral" : "success"}>
      {archived ? archivedLabel : activeLabel}
    </StatusBadge>
  );
}

export function SessionStatusBadge({ status }: { status?: string }) {
  const label = status || "idle";
  const tone: DesignStatusTone =
    label === "idle" ? "success" : label === "running" ? "info" : "neutral";

  return (
    <StatusBadge tone={tone} pulse={label === "running"}>
      {label}
    </StatusBadge>
  );
}

export function MetadataBadge({
  tone = "info",
  children,
  className,
  ...props
}: StatusBadgeProps) {
  return (
    <StatusBadge tone={tone} className={cn("text-[11px] px-1.5", className)} {...props}>
      {children}
    </StatusBadge>
  );
}
