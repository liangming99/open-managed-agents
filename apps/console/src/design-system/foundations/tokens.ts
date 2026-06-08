export type DesignStatusTone =
  | "neutral"
  | "success"
  | "info"
  | "warning"
  | "danger"
  | "brand"
  | "violet";

export const statusToneClasses: Record<DesignStatusTone, string> = {
  neutral: "bg-bg-surface text-fg-muted",
  success: "bg-success-subtle text-success",
  info: "bg-info-subtle text-info",
  warning: "bg-warning-subtle text-warning",
  danger: "bg-danger-subtle text-danger",
  brand: "bg-brand-subtle text-brand",
  violet: "bg-accent-violet-subtle text-accent-violet",
};

export const surfaceClasses = {
  panel: "border border-border rounded-lg bg-bg",
  subtlePanel: "border border-border rounded-lg bg-bg-surface/30",
  interactivePanel:
    "border border-border rounded-lg bg-bg hover:border-border-strong transition-colors duration-[var(--dur-quick)] ease-[var(--ease-soft)]",
  tablePanel: "border border-border rounded-lg overflow-x-auto bg-bg",
} as const;

export const formControlClasses =
  "w-full border border-border rounded-md px-3 py-2 min-h-11 sm:min-h-0 text-sm bg-bg text-fg outline-none focus:border-brand transition-colors duration-[var(--dur-quick)] ease-[var(--ease-soft)] placeholder:text-fg-subtle";

export const inlineActionClasses =
  "inline-flex items-center min-h-11 sm:min-h-0 text-sm text-brand hover:underline";
