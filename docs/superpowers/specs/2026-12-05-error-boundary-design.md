# Error boundary — design

- **Date:** 2026-12-05
- **Status:** awaiting approval

## Intent

An unexpected render/runtime error currently blanks the whole page. Add React error
boundaries so the app shows a friendly, recoverable message instead, and so a crash
in the routed content does not take down the header and menu.

## Goals

- A reusable `ErrorBoundary` component (class, as React requires).
- A route-level boundary around the routed content so the shell (header, menu,
  footer) stays usable.
- A top-level boundary as a final safety net.
- A friendly fallback with a **Reload** button.
- Catch failed lazy-route/chunk loads, which surface as render-time errors.
- Cover the behavior with a test.

## Non-goals

- Per-route boundaries (option C).
- Error reporting to an external service.
- Catching event-handler or async errors (React boundaries cannot).
- A reset-without-reload flow.

## Constraints

- React 19: error boundaries must be class components; no new dependency.
- Existing stack: TypeScript, Bootstrap, Vitest + Testing Library.
- No visual redesign; reuse the existing muted Bootstrap typography.

## Approaches considered

- **A. Top-level only** — one boundary in `main.tsx`. Simple, but a route crash
  replaces the shell too.
- **B. Route-level + top-level (chosen)** — boundary around the routed content in
  `MainContent`, plus one at the root. The menu survives route crashes; the root
  catches anything else.
- **C. Per-route boundaries** — more granular, but more wiring than needed.

## Design

### `src/components/ErrorBoundary.tsx`

- Class component extending `React.Component`.
- Props: `children: ReactNode`, optional `fallback?: ReactNode`.
- State: `{ hasError: boolean }`.
- `static getDerivedStateFromError()` sets the error state.
- `componentDidCatch(error, info)` logs via `console.error`.
- Renders `fallback` if provided, otherwise a default fallback: a `mb-4` block
  with "Something went wrong while displaying this page." and a Bootstrap
  **Reload** button calling `window.location.reload()`.

### Integration

- `src/main.tsx`: wrap `<Flowtos />` in `<ErrorBoundary>`.
- `src/app/MainContent.tsx`: wrap the `<Suspense>` subtree in `<ErrorBoundary>`,
  leaving `<Menu>` outside so navigation survives.
- Key the route-level boundary with `activeItemKey` so navigating to another
  section remounts it and clears the error state.

### Test

`src/components/ErrorBoundary.test.tsx`:

- renders children when nothing throws;
- renders the default fallback when a child throws;
- renders a custom `fallback` when provided.

`console.error` is stubbed in the throwing cases to keep output clean.

## Verification

`pnpm build`, `pnpm test --run`, `pnpm lint` all pass, working tree committed.
