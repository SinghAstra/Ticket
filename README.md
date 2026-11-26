# Support Ticket Dashboard

A small support ticket dashboard built with Next.js, TypeScript, shadcn/ui and Biome.

## Getting started

Requires Node 20.9+ and pnpm.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command       | Description               |
| ------------- | ------------------------- |
| `pnpm dev`    | Start the dev server      |
| `pnpm build`  | Create a production build |
| `pnpm test`   | Run the Vitest test suite |
| `pnpm lint`   | Check lint and formatting |
| `pnpm format` | Apply Biome fixes         |

## Reproducing the failed save

The mock API in `src/features/tickets/api.ts` rejects the first status
update after every page load. Subsequent updates succeed.

1. Change any ticket's status from its row.
2. An error appears under the row and the badge keeps the last saved status.
3. Press **Retry**. The new status is saved and the filter reflects it.

Reload the page to reproduce it again.

## Structure

- `api.ts` mock async API with a deterministic first-save failure
- `reducer.ts` tracks saved status separately from pending saves
- `use-tickets.ts` loading, saving, retry and dismiss
- `ticket-dashboard.tsx` filter state and layout
- `ticket-table.tsx`, `ticket-row.tsx`, `save-error-row.tsx` list UI
