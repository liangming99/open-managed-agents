---
name: design-system-review
description: >
  Review frontend changes that create, migrate, or use a Design System.
  Trigger when asked to review UI component-library work, design tokens,
  reusable component extraction, duplicated page-local UI, or visual
  regression risk after Design System migration.
---

# Design System Review

Use this skill for code review, not implementation. Lead with findings, ordered
by severity, with file and line references.

## Review Flow

1. Read the local Design System guide first:
   `apps/console/src/design-system/README.md`.
2. Inspect the diff and classify touched UI into:
   foundations, primitives, composite components, application patterns, and
   page-specific UI.
3. Check that new UI imports from `@/design-system` where possible. Flag new
   page-local `inputCls`, status pill classes, card shells, copy buttons, or
   modal form recipes when an existing Design System export fits.
4. Check token discipline. Flag hard-coded colors, unregistered repeated class
   recipes, and resource-specific colors that should be semantic tokens.
5. Check accessibility and interaction contracts:
   labelled form controls, focus states, disabled/loading states, row action
   propagation, keyboard-accessible popovers, and destructive action separation.
6. Check migration safety:
   no business API changes, no unrelated page logic changes, no broad formatting,
   no visual churn outside touched routes.
7. Verify with the smallest commands that cover the change:
   `pnpm --filter managed-agents-console typecheck`,
   `pnpm --filter managed-agents-console test`, and visual regression on touched
   core routes.

## Output

- Findings first. Include severity and exact path/line.
- Then list open questions or assumptions.
- Then give a short verification summary.
- If no issues are found, say so and name any remaining test or visual-risk gaps.
