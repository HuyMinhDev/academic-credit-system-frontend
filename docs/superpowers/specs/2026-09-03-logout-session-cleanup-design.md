# Logout Session Cleanup Design

## Goal

Ensure logging out removes all account-specific client data so a subsequent user cannot see cached data from the previous account.

## Scope

- Clear the Zustand authentication state (`token`, `user`, and loading state).
- Remove the persisted `auth-storage` entry instead of leaving a persisted null-valued session.
- Clear the complete browser React Query cache, including inactive queries and mutation state.
- Apply the same cleanup for explicit logout and automatic logout after `401` or `403` responses.
- Redirect to the login page with history replacement so Back does not return to an authenticated screen.
- Preserve account-independent preferences such as theme and language.

## Design

Move QueryClient construction into a small shared module that owns the browser singleton and exposes a cache-clearing function. Add one session cleanup function that coordinates the auth store, persisted auth storage, and React Query cache. The header logout action and Axios auth-failure handler will both call this function, preventing the two logout paths from drifting.

The cleanup function will remain safe during server-side execution: persisted storage and browser cache clearing will only be attempted when the related browser-backed instances exist.

## Error Handling

Session cleanup is local and synchronous with the current storage implementation. Navigation occurs after cleanup. API authentication failures continue rejecting the original request after clearing the session and redirecting.

## Verification

- Add focused tests for clearing in-memory authentication state, persisted auth storage, and all QueryClient data.
- Run the focused test, lint the touched files, and run the production build.

