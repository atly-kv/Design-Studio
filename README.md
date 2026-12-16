# KV Design Studio Portal

The home of KeyValue's design team: graphic, motion, visual and product designers.
It replaces the Confluence pages for onboarding, the UX team, the design process,
up-skilling sessions and the prompt library, and adds tools the team can use day to day.

Built with **Next.js 16** (App Router, Turbopack, Cache Components), **Tailwind CSS v4** and
**shadcn/ui** (Radix base, Nova preset), customised to the KeyValue brand palette. Sign-in is
**Better Auth** with Google, and team data lives in **SQLite / Turso** through **Drizzle ORM**.

## Run it

```bash
npm install
cp .env.example .env.local   # then set BETTER_AUTH_SECRET (openssl rand -base64 32)
npm run dev                  # migrates the local database, then http://localhost:3000
```

Without Google credentials, the sign-in page offers a **development-only "sign in as a
teammate"** list, so the whole portal works locally straight away. It never appears in a
production build.

```bash
npm run build      # production build
npm run lint
npm run db:studio  # browse the database in Drizzle Studio
```

## What's inside

| Page | Route | What it does |
| --- | --- | --- |
| Home | `/` | Greeting, live "up next" meetings, onboarding progress, latest session, prompt of the day, team snapshot, who-to-ask, kickoff-to-handoff docs |
| About the Studio | `/about` | Mission, approach, priorities, team by discipline |
| Team | `/team` | Searchable directory with discipline filters, profile sheets (`/team?member=<id>`), "the right person to approach" map |
| Culture | `/culture` | Workations, trips, sports, team lunch, studio rituals |
| Onboarding | `/onboarding` | Welcome, first day at a glance, **interactive checklist with saved progress**, Slack channels, meetings |
| Design Process | `/process` | UX and usability, interactive Ideate / Create / Validate explorer linked to matching prompts |
| Up-skilling Sessions | `/sessions` | All 17 sessions with recordings and resources, topic filters, search, **session ideas board with upvotes** |
| Prompt Library | `/prompts` | 32 prompts across 8 categories, **fill-in-the-blanks workbench**, copy, open in Claude or ChatGPT, favourites, add your own |
| Resources | `/resources` | Confluence docs, creative contacts, Slack channels, tool directory linked to sessions |

Across the app:

- **⌘K / Ctrl+K (or `/`)**: search pages, people, sessions, prompts, docs and tools
- **Account menu** (sidebar footer): your linked team profile, re-link it, sign out
- Light and dark themes, collapsible sidebar (**⌘B**), responsive down to mobile

## Editing content

All content lives in typed data files. Edit them and the whole portal updates:

| File | Content |
| --- | --- |
| `src/data/team.ts` | People, roles, disciplines, "ask me about" superpowers, go-to map |
| `src/data/sessions.ts` | Up-skilling sessions, speakers, recordings, resources |
| `src/data/prompts.ts` | Prompt categories and prompts (use `{{variable}}` for blanks) |
| `src/data/studio.ts` | Mission, priorities, meetings, Slack channels, culture |
| `src/data/onboarding.ts` | Onboarding checklist |
| `src/data/process.ts` | UX design process phases |
| `src/data/resources.ts` | Confluence docs and tools |

Team photos are in `public/team/<member-id>.jpg`; the logo is in `public/brand/`.
To add a new joiner, add an entry to `team.ts` and drop their photo in `public/team/`.

## Sign-in

Everything except `/sign-in` requires a session. `src/proxy.ts` sends visitors without a session
cookie to `/sign-in`, and every `/api/*` route checks the session itself.

**Set up Google sign-in** (once, by whoever owns the Google Cloud project):

1. Google Cloud Console → *APIs & Services* → *OAuth consent screen*: choose **Internal** so
   only the KeyValue Workspace can use it.
2. *Credentials* → *Create credentials* → *OAuth client ID* → *Web application*.
3. Authorised redirect URIs: `http://localhost:3000/api/auth/callback/google` for local work,
   plus `https://<your-portal-domain>/api/auth/callback/google` for production.
4. Put the client ID and secret in `.env.local` as `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`.

| Variable | What it does |
| --- | --- |
| `BETTER_AUTH_SECRET` | Signs sessions. Required; generate with `openssl rand -base64 32` |
| `BETTER_AUTH_URL` | Public URL of the portal. Leave empty locally; **set it in production** |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | The OAuth client above |
| `ALLOWED_EMAIL_DOMAINS` | Domains that can sign in (default `keyvalue.systems`). With one domain, Google enforces it as well |
| `ADMIN_EMAILS` | Comma-separated emails that can remove any prompt or session idea |

On first sign-in, the account is matched to a person in `src/data/team.ts` by name (for example
"Divya Sajit"). If the name doesn't match, the account menu asks the person to link their
profile. Each profile can belong to one account.

## Data

| Data | Who sees it | Stored in |
| --- | --- | --- |
| Onboarding progress, prompt favourites | Only you | `onboarding_progress`, `prompt_favorite` |
| Studio-added prompts | The whole studio | `custom_prompt` |
| Session ideas and upvotes (one per person) | The whole studio | `session_proposal`, `proposal_vote` |
| Accounts and sessions | Better Auth | `user`, `session`, `account`, `verification` |

Only the author or an admin can remove a prompt or an idea. The schema is in `src/db/schema.ts`
and the API routes are under `src/app/api/`.

- **Locally** the database is a file, `data/kv-portal.db` (git-ignored).
- **In production** use [Turso](https://turso.tech) (hosted libSQL, same SQLite dialect): set
  `DATABASE_URL=libsql://…` and `DATABASE_AUTH_TOKEN`, then run `npm run db:migrate`. A plain
  file database won't work on serverless hosts such as Vercel.
- **Changing the schema:** edit `src/db/schema.ts`, run `npm run db:generate` to write a
  migration into `drizzle/`, then `npm run db:migrate`.

## Good to know
- **Prompt library content.** The Confluence export only had the introduction, so the 32 prompts
  are a starter set written for this portal. Review them and swap in the team's own.
- **Attachments.** Session PDFs that were attached on Confluence (e.g. *power of restraint.pdf*)
  appear as "attached on Confluence" until they're uploaded somewhere linkable.

## Roadmap ideas

1. Admin editing for sessions and team members, so nobody has to touch code
2. Creative request intake for graphics and motion work
3. Slack integration: post new sessions and proposals to `#design-studio`
4. A workation and team-lunch photo wall
