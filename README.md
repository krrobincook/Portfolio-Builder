# Portfolio Builder

A polished React + Vite portfolio builder with a dark navy/mint workspace, live editor preview, draft persistence, publish flow, and public `/p/:slug` route.

## Run locally

```bash
npm install
npm run dev
```

The current UI works immediately with local browser persistence so it can be previewed without a Supabase project. `src/lib/supabase.js` is already configured for the publishable client key, and `supabase/schema.sql` contains the production table and RLS policies.

## Supabase + Render

1. Run `supabase/schema.sql` in the Supabase SQL editor.
2. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to local `.env.local` and Render environment variables.
3. Connect the repository to a Render Static Site with build command `npm run build` and publish directory `dist`.

The intended production model is one Render deployment with unique public routes (`/p/:slug`), not one service per user. Never add a service-role key to frontend environment variables.

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
