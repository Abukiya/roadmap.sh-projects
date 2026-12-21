# Personal Blog

A Next.js personal blog with a public reading experience and a Basic-Auth-protected admin dashboard for writing, editing, and deleting articles. Articles are stored as markdown in a local JSON file. A solution for **Beginner Backend Project #6 (Personal Blog)** from [roadmap.sh](https://roadmap.sh/projects/personal-blog).

## Screenshots

### Desktop

![Personal Blog](screenshot.png)

## Features

- **Public landing page** — intro with the latest published article count and links to start reading.
- **Article home (`/home`)** — a featured card for the latest article, followed by an archive of earlier articles with dates and reading times.
- **Article page (`/articles/[id]`)** — renders markdown (headings, lists, code blocks, blockquotes, links) with summary, publish date and reading time, plus a link to the next article.
- **Smart `/articles` route** — redirects to the latest article, or to `/home` when the blog is empty.
- **Admin dashboard (`/admin`)** — lists published articles with edit and delete actions.
- **Create and edit forms** — server-validated title, date, topic, summary and markdown content, with per-field error messages and pending states.
- **Protected admin** — HTTP Basic Auth enforced in `proxy.ts` and re-checked inside every admin server action.
- **Safe file writes** — articles are persisted through a serialized mutation queue and atomic temporary-file renames.
- **Cached reads** — article queries use Next.js caching tags, invalidated after writes.
- **Typed, responsive, accessible UI** — design tokens in Tailwind CSS v4, semantic landmarks, focus rings and reduced-motion support.

## Tech Stack

- **Next.js 16** — App Router, Server Components, Server Actions, Turbopack
- **React 19** — `useActionState` for form handling
- **TypeScript** — strict typing across data, API and UI layers
- **Tailwind CSS v4** — utility-first styling with a `@theme` design system
- **react-markdown** — markdown rendering with custom components
- **Node.js** — `node:fs/promises` for JSON persistence, `node:crypto` for Basic Auth comparison
- **`next/font/google`** — Space Grotesk, IBM Plex Sans and IBM Plex Mono

## What I Learned

I learned more about Next.js by building this project:

- **App Router and route groups** — organizing public pages under `app/(public)` and admin pages under `app/admin`, with separate layouts for the site chrome and admin chrome.
- **Server Components by default** — fetching data directly in async page and layout components, and using `"use client"` only for interactive pieces like the article form.
- **Server Actions** — handling create, update and delete requests from forms without writing separate API routes, plus validating input on the server.
- **Form state with React 19** — using `useActionState` to show field errors, preserve submitted values and track pending state.
- **Next.js 16 caching APIs** — marking reads with `"use cache"`, `cacheTag("articles")`, and invalidating them after mutations with `updateTag("articles")`.
- **Dynamic routes and metadata** — awaiting `params` as a Promise, generating static params with `generateStaticParams`, and per-article titles and descriptions with `generateMetadata`.
- **Authentication at the edge of the app** — protecting `/admin` routes in `proxy.ts` (the renamed middleware file in Next.js 16) with HTTP Basic Auth, and verifying credentials again in server actions with `requireAdmin`.
- **File-based persistence** — reading and writing `data/articles.json` safely with temporary files, atomic renames and a mutation queue.
- **Styling and fonts** — defining a full design-token system with Tailwind CSS v4 `@theme` and loading fonts with `next/font/google`.
- **Deployment mindset** — redirects, `notFound()`, validation errors and empty states handled explicitly.

## How to Run

Requires Node.js 20 or newer. Admin routes need credentials in `.env.local` (or your environment):

```bash
ADMIN_USERNAME=admin
ADMIN_PASSWORD=your-password
```

```bash
npm install
npm run dev        # start the dev server at http://localhost:3000
```

Other scripts:

```bash
npm run lint       # run ESLint
npm run build      # create a production build
npm start          # serve the production build
```

Open `http://localhost:3000/` for the public site and `http://localhost:3000/admin` for the dashboard (your browser will prompt for the admin credentials).

## Project Structure

```text
06-personal-blog/
├── app/
│   ├── (public)/
│   │   ├── page.tsx
│   │   ├── home/page.tsx
│   │   └── articles/
│   │       ├── page.tsx
│   │       └── [id]/page.tsx
│   ├── admin/
│   │   ├── (dashboard)/
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   └── (forms)/articles/
│   │       ├── new/page.tsx
│   │       └── [id]/edit/page.tsx
│   └── layout.tsx
├── proxy.ts          # Basic Auth protection for /admin
├── components/layout/
├── features/articles/
│   ├── api/           # article store, queries and server actions
│   ├── components/    # public and admin UI
│   ├── types.ts
│   └── utils/
├── lib/auth/          # Basic Auth helpers
├── data/articles.json
└── README.md
```

## Author

Abukiya - 2026
