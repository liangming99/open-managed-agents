import type { ButtonHTMLAttributes, ReactNode } from "react";
import { CheckIcon, CopyIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  inlineActionClasses,
  surfaceClasses,
} from "../foundations/tokens";

interface MetricCardProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  value: number | string | undefined;
}

export function MetricCard({ label, value, className, ...props }: MetricCardProps) {
  return (
    <button
      type="button"
      className={cn(
        "group relative text-left px-4 py-3.5 rounded-md",
        surfaceClasses.interactivePanel,
        className,
      )}
      {...props}
    >
      <div className="font-display text-[28px] leading-none font-semibold text-fg group-hover:text-brand transition-colors duration-[var(--dur-quick)] ease-[var(--ease-soft)] tabular-nums">
        {value ?? "-"}
      </div>
      <div className="mt-2 text-[11px] uppercase tracking-[0.08em] text-fg-muted font-medium">
        {label}
      </div>
    </button>
  );
}

interface CopyCodeButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  value: string;
  copied: boolean;
  marker?: ReactNode;
  multiline?: boolean;
  children?: ReactNode;
}

export function CopyCodeButton({
  value,
  copied,
  marker,
  multiline = false,
  children,
  className,
  ...props
}: CopyCodeButtonProps) {
  const Icon = copied ? CheckIcon : CopyIcon;

  return (
    <button
      type="button"
      className={cn(
        "group inline-flex w-full sm:w-auto items-center gap-3 pl-3 pr-2 py-2 rounded-md border border-border bg-bg-surface/50 hover:border-border-strong transition-colors duration-[var(--dur-quick)] ease-[var(--ease-soft)] text-left",
        className,
      )}
      {...props}
    >
      {marker && (
        <span className="shrink-0 text-fg-subtle select-none font-mono text-xs">{marker}</span>
      )}
      <span
        className={cn(
          "min-w-0 font-mono text-[13px] text-fg flex-1",
          multiline ? "whitespace-normal leading-snug" : "truncate",
        )}
      >
        {children ?? value}
      </span>
      <span className="shrink-0 text-fg-subtle group-hover:text-fg transition-colors duration-[var(--dur-quick)] ease-[var(--ease-soft)] p-1">
        <Icon className="size-3.5" />
      </span>
    </button>
  );
}

export function InlineAction({
  className,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      className={cn(inlineActionClasses, className)}
      {...props}
    />
  );
}
