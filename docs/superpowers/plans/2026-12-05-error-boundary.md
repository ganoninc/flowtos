# Error Boundary Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add reusable error boundaries so runtime render errors show a friendly fallback instead of a blank page, while keeping the app shell usable.

**Architecture:** A class-based `ErrorBoundary` in `components/` renders its children or a fallback. One instance wraps the whole app in `main.tsx`; another wraps the routed content inside `MainContent` (outside `Suspense`, inside the shell) and is keyed by the active menu section so navigating away clears the error.

**Tech Stack:** React 19, TypeScript, Bootstrap, Vitest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-05-error-boundary-design.md`

## Global Constraints

- Error boundaries must be class components (React 19); no new dependency.
- Fallback copy: "Something went wrong while displaying this page."
- Reload button label: "Reload".
- No visual redesign; reuse Bootstrap utility classes.

## Review Focus

- Errors raised in event handlers or async callbacks are not caught by React boundaries and must not be assumed handled.
- A lazy-route/chunk load rejection is a render-time throw; the route boundary must sit outside `Suspense` to catch it.
- After a route error, navigating to another menu section must clear the error via remount (boundary keyed by `activeItemKey`).
- The top-level boundary must catch errors outside the routed content (for example in the shell).

---

### Task 1: `ErrorBoundary` component

**Files:**
- Create: `src/components/ErrorBoundary.tsx`
- Test: `src/components/ErrorBoundary.test.tsx`

**Interfaces:**
- Produces: default export `ErrorBoundary` with props `{ children: ReactNode; fallback?: ReactNode }`.

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import ErrorBoundary from './ErrorBoundary'

const ThrowingChild = () => {
    throw new Error('boom')
}

describe('ErrorBoundary', () => {
    let consoleError: ReturnType<typeof vi.spyOn>

    beforeEach(() => {
        consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    })

    afterEach(() => {
        consoleError.mockRestore()
    })

    it('renders its children when nothing throws', () => {
        render(
            <ErrorBoundary>
                <p>All good</p>
            </ErrorBoundary>,
        )

        expect(screen.getByText('All good')).toBeInTheDocument()
    })

    it('renders the default fallback when a child throws', () => {
        render(
            <ErrorBoundary>
                <ThrowingChild />
            </ErrorBoundary>,
        )

        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /reload/i })).toBeInTheDocument()
    })

    it('renders a custom fallback when provided', () => {
        render(
            <ErrorBoundary fallback={<p>Custom fallback</p>}>
                <ThrowingChild />
            </ErrorBoundary>,
        )

        expect(screen.getByText('Custom fallback')).toBeInTheDocument()
    })

    it('clears the error when remounted with a new key', () => {
        const { rerender } = render(
            <ErrorBoundary key='a'>
                <ThrowingChild />
            </ErrorBoundary>,
        )
        expect(screen.getByText(/something went wrong/i)).toBeInTheDocument()

        rerender(
            <ErrorBoundary key='b'>
                <p>Recovered</p>
            </ErrorBoundary>,
        )

        expect(screen.getByText('Recovered')).toBeInTheDocument()
    })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm test --run src/components/ErrorBoundary.test.tsx`
Expected: FAIL — cannot resolve `./ErrorBoundary`.

- [ ] **Step 3: Implement `ErrorBoundary`**

Create `src/components/ErrorBoundary.tsx` as a class component with `children` and optional `fallback` props. Use `getDerivedStateFromError` to set `hasError`, log in `componentDidCatch`, and render the provided `fallback` or a default block containing the copy above and a Bootstrap `Button` that calls `window.location.reload()`.

- [ ] **Step 4: Run the test to verify it passes**

Run: `pnpm test --run src/components/ErrorBoundary.test.tsx`
Expected: PASS (4 tests).

- [ ] **Step 5: Run the full suite and lint**

Run: `pnpm test --run && pnpm lint`
Expected: all tests pass, lint exit 0.

- [ ] **Step 6: Commit**

```bash
git add src/components/ErrorBoundary.tsx src/components/ErrorBoundary.test.tsx
git commit -m "feat: add reusable error boundary"
```

### Task 2: Wire boundaries into the app

**Files:**
- Modify: `src/main.tsx`
- Modify: `src/app/MainContent.tsx`

**Interfaces:**
- Consumes: `ErrorBoundary` from Task 1.
- Produces: no new public API.

- [ ] **Step 1: Wrap the app in `main.tsx`**

Import `ErrorBoundary` and wrap `<Flowtos photoLibraryEndpoint={photoLibraryEndpoint} />` with it.

- [ ] **Step 2: Add the route-level boundary in `MainContent.tsx`**

Import `ErrorBoundary`. Wrap the `<Suspense fallback={<LoadingIndicator />}>…</Suspense>` subtree in `<ErrorBoundary key={activeItemKey}>`, keeping `<Menu>` outside the boundary so navigation survives.

- [ ] **Step 3: Verify**

Run: `pnpm build && pnpm test --run && pnpm lint`
Expected: build exit 0, all tests pass, lint exit 0.

- [ ] **Step 4: Commit**

```bash
git add src/main.tsx src/app/MainContent.tsx
git commit -m "feat: add app and route error boundaries"
```
