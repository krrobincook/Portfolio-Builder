# Portfolio Builder

Portfolio Builder is a polished React application that lets users create, customize, preview, publish, and share personal portfolio websites without writing code.

Each published portfolio receives a unique public URL:

```text
https://your-app.onrender.com/p/your-slug
```

## Features

- Supabase email/password authentication
- Protected dashboard and editor routes
- Live responsive portfolio preview
- Draft persistence with Supabase and local browser fallback
- Editable profile, bio, location, email, phone, and contact details
- Skills, experience, education, and project management
- Project descriptions, technologies, categories, live links, GitHub links, and other links
- Dynamic project category filters
- Dark and light portfolio themes
- Sticky portfolio navigation
- Publish, unpublish, republish, and copy-link actions
- Public `/p/:slug` portfolio routes
- Supabase Row Level Security policies
- Responsive desktop, tablet, and mobile layouts

## Tech stack

- React 19
- Vite
- React Router
- CSS
- Lucide React
- Supabase Auth
- Supabase PostgreSQL
- Render Static Site

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

Useful commands:

```bash
npm run build
npm run lint
npm run preview
```

## Environment variables

Create `.env.local` in the project root:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=your-publishable-key
```

Never add a Supabase service-role key to frontend code or frontend environment variables.

## Supabase setup

1. Create or open a Supabase project.
2. Open **SQL Editor**.
3. Run [`supabase/schema.sql`](supabase/schema.sql).
4. Enable email/password authentication under **Authentication → Providers**.
5. Configure the production site URL and redirect URL in **Authentication → URL Configuration**.

The schema creates the `portfolios` table with `user_id`, `slug`, `data` JSONB, `is_published`, and timestamps. It also enables Row Level Security so users can edit only their own portfolios while public visitors can read only published portfolios.

## Render deployment

Create a Render **Static Site** connected to the GitHub repository.

```text
Branch: main
Build command: npm ci && npm run build
Publish directory: dist
```

Add these Render environment variables:

```text
VITE_SUPABASE_URL
VITE_SUPABASE_PUBLISHABLE_KEY
```

Add this Render rewrite so React Router routes work on refresh:

```text
Source: /*
Destination: /index.html
Action: Rewrite
```

The application uses one Render deployment for all users. It does not create a separate Render service for each portfolio. Portfolio data is stored in Supabase and public pages are served through `/p/:slug`.

## Application routes

```text
/              Landing page
/login         Login
/signup        Signup
/dashboard     User dashboard
/editor        Portfolio editor
/preview       Preview and publish
/p/:slug       Public portfolio
/settings      Account settings
```

## Data model

Portfolio-specific information is stored in the `data` JSONB column. It contains:

```text
basics
social
skills
experience
education
projects
theme
template
```

## Security

- Frontend uses only the Supabase publishable key.
- Service-role and Render API keys are never exposed in the browser.
- Users can access and modify only their own portfolio records.
- Unpublished portfolios are not publicly readable.
- Public visitors can only load records where `is_published = true`.

## Project structure

```text
src/
  App.jsx              Main routes and application UI
  App.css              Application and portfolio styling
  index.css            Global styles and fonts
  lib/
    supabase.js        Supabase client configuration
    portfolio.js       Portfolio persistence helpers
supabase/
  schema.sql           Database table and RLS policies
```
