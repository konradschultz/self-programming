# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Start dev server (http://localhost:5173)
npm run build     # Type-check then bundle (tsc && vite build)
npm run lint      # ESLint with zero warnings tolerance
npm run preview   # Preview the production build locally
```

There is no test suite in this project.

## Environment setup

Copy `.env.example` to `.env` and fill in both variables before running:

```
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
```

`src/config.ts` validates these at startup and throws if either is missing. The Supabase client singleton is created once in `src/supabase/index.ts` and imported directly by pages and context — never re-instantiated.

## Architecture

**Auth state** lives entirely in `src/context/SessionContext.tsx`. `SessionProvider` wraps the whole app, sets up a single `supabase.auth.onAuthStateChange` listener, and exposes `{ session }` via the `useSession()` hook. While the initial auth check is in flight, `SessionProvider` renders `<LoadingPage />` instead of children — so by the time any route renders, `session` is either a valid `Session` object or `null`, never indeterminate.

**Routing** is declared in `src/router/index.tsx` using React Router v7's `createBrowserRouter`. `Providers` (the root layout element) is what mounts `SessionProvider`. Protected routes are grouped under a nested route whose `element` is `AuthProtectedRoute` — add new protected pages as siblings of `ProtectedPage` inside that group. `AuthProtectedRoute` redirects unauthenticated users to `/auth/sign-in`; auth pages (`SignInPage`, `SignUpPage`) redirect already-authenticated users to `/`.

**Adding a protected route:** add the page component under `src/pages/`, then add its route inside the `AuthProtectedRoute` children block in `src/router/index.tsx`.

**Adding a public route:** add the page component under `src/pages/`, then add its route as a sibling of `HomePage` in `src/router/index.tsx`.

**Adding providers/context:** wrap children inside `src/Providers.tsx`.

## Supabase dashboard prerequisites

Before the sign-up/email-confirmation flow works end-to-end:

1. **Authentication > URL Configuration > Site URL** — set to `http://localhost:5173` (dev) or your production URL.
2. **Authentication > URL Configuration > Redirect URLs** — add `http://localhost:5173/**`.
3. **Authentication > Providers > Email > Confirm email** — toggle controls whether sign-up requires email confirmation before a session is issued.
