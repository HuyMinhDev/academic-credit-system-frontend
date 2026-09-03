# Logout Session Cleanup Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development (if subagents available) or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove all account-specific browser state and cached API data whenever the user logs out or the API invalidates the session.

**Architecture:** A shared QueryClient module owns the browser singleton. A central session cleanup function clears Zustand state, persisted authentication storage, and the entire QueryClient cache; all logout entry points call it.

**Tech Stack:** Next.js 16 App Router, React 19, Zustand 5 persist middleware, TanStack React Query 5, Axios, Node test runner.

---

### Task 1: Add a testable session cleanup contract

**Files:**
- Create: `lib/session-cleanup.ts`
- Create: `lib/session-cleanup.test.mjs`
- Modify: `package.json`

- [ ] Write a failing test proving cleanup resets auth state, removes persisted auth storage, and clears query and mutation caches.
- [ ] Run the focused test and confirm it fails because the cleanup function does not exist.
- [ ] Implement the minimal cleanup coordinator and rerun the focused test.

### Task 2: Share and clear the browser QueryClient

**Files:**
- Create: `lib/query-client.ts`
- Modify: `components/providers/query-provider.tsx`

- [ ] Move QueryClient construction and browser singleton ownership into `lib/query-client.ts`.
- [ ] Expose a browser-safe function that clears the singleton cache when it exists.
- [ ] Keep the provider behavior and default query/mutation options unchanged.

### Task 3: Route all logout paths through cleanup

**Files:**
- Modify: `stores/auth.store.ts`
- Modify: `components/layout/admin-header.tsx`
- Modify: `lib/api-client.ts`

- [ ] Ensure auth logout also removes the persisted `auth-storage` entry.
- [ ] Update the header action to clear the session before using `router.replace(ROUTES.LOGIN)`.
- [ ] Update `401` and `403` handling to use the same cleanup function.

### Task 4: Verify the behavior

**Files:**
- Verify all modified files.

- [ ] Run the focused session cleanup test.
- [ ] Run ESLint on the touched TypeScript and TSX files.
- [ ] Run `npm run build` and confirm the Next.js production build succeeds.
- [ ] Review the final diff and confirm the unrelated certificate-list changes are untouched.

