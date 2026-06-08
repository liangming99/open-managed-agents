# Console Design System

This folder is the public UI entry point for the Console app. New UI should import
from `@/design-system` first; add missing primitives or patterns here before
adding another page-local class recipe.

## Current Inventory

Foundations:

- Style tokens live in `src/index.css`: `--brand`, `--bg`, `--fg`, semantic
  status colors, borders, shadows, motion durations, easing curves, radius, and
  shadcn token aliases.
- Reusable class tokens live in `foundations/tokens.ts`: status tones, panel
  shells, form controls, and inline action links.

Primitives:

- shadcn/Radix primitives are re-exported through `primitives.ts`: `Button`,
  `Checkbox`, `Popover`, `Tabs`, `Textarea`, and table primitives.
- Existing `components/ui/*` remains the implementation source for low-level
  shadcn components.

Composite components:

- Page chrome: `Page`, `PageHeader`, `DataTable`.
- Form controls: `Field`, `TextInput`, `SecretInput`, `Select`, `Combobox`.
- List interactions: `FilterChip`, `CreatedFilterChip`, `FacetedFilter`,
  `RowActionsMenu`.
- Feedback and display: `Modal`, `EmptyState`, `Skeleton`, `FormError`,
  `StatusBadge`, `RecordStatusBadge`, `SessionStatusBadge`, `MetadataBadge`.

Application patterns:

- Dashboard patterns: `MetricCard`, `CopyCodeButton`, `InlineAction`.
- Domain badges: use `RecordStatusBadge` for active/archived resources and
  `SessionStatusBadge` for session lifecycle rows.

## Repeated Interaction Patterns

- List pages use server-driven filters, `DataTable`, `FilterChip`, and
  `CreatedFilterChip`; avoid client-side filtering over partially-loaded rows.
- Create/edit forms open in `Modal`, use `Field` with `TextInput` or
  `SecretInput`, and surface submit errors with `FormError`.
- Row-level destructive actions go through `RowActionsMenu` so propagation,
  keyboard focus, and danger styling stay consistent.
- Copy-to-clipboard controls use `CopyCodeButton` with explicit copied state.
- Empty routes and panels use `EmptyState` with an entity `kind` where possible.

## Usage Rules

- Prefer `import { Button, DataTable, TextInput } from "@/design-system"`.
- Do not add a new page-local `inputCls`, status pill, card shell, or copy
  button if a Design System export can express it.
- If a new visual pattern recurs on two or more pages, add it here and migrate
  the second page in the same change.
- Keep tokens semantic. Add `success`, `warning`, `danger`, or surface tokens;
  avoid resource-specific colors in page files.
- Verify migrations with `pnpm --filter managed-agents-console typecheck`,
  `pnpm --filter managed-agents-console test`, and a visual pass on the touched
  routes.
