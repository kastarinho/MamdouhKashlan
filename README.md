# Mamdouh Kashlan — Memorial & Archive

A digital memorial, biography, interactive timeline, and curated collection
for the late Syrian artist **Mamdouh Kashlan / ممدوح قشلان** (1929 – 2022),
one of the founding pioneers of Syrian modern art.

The site is fully **trilingual** (English · Arabic · French) with RTL support,
features a curated **collection / marketplace** for paintings and belongings
from the artist's personal collection (these are not the artist's own
paintings), and includes a **secure admin dashboard** for content management.

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS · Framer Motion
- Custom file-backed JSON content store under `/data` (drop-in replaceable
  with PostgreSQL / Supabase by re-implementing `src/lib/db.ts`)
- JWT cookie sessions with bcrypt hashed admin password
- Trilingual routing: `/en`, `/ar`, `/fr` with auto-detect + cookie
- SEO: per-locale metadata, robots.txt, sitemap.xml

## Quick start

```bash
# 1. install
npm install

# 2. seed the admin account from .env.local (or .env)
cp .env.example .env.local      # then edit ADMIN_PASSWORD + AUTH_SECRET
npm run seed:admin

# 3. dev
npm run dev
# open http://localhost:3000
```

The site auto-redirects `/` to your preferred language.
Admin login lives at `/<locale>/admin/login`.

## Environment

| variable        | description                                                         |
| --------------- | ------------------------------------------------------------------- |
| `AUTH_SECRET`   | long random string used to sign session JWTs (min 16 chars)         |
| `ADMIN_EMAIL`   | email used by `npm run seed:admin` and shown on login               |
| `ADMIN_PASSWORD`| password hashed with bcrypt and saved to `data/admin.json`          |

`AUTH_SECRET` must be set in production — the app refuses to mint sessions
without it.

## Content layout

```
data/
├─ collection.json    # curated pieces from the artist's collection
├─ biography.json     # museum-style biography (sections in en/ar/fr)
├─ timeline.json      # interactive timeline entries
├─ inquiries.json     # contact form submissions (admin-only)
└─ admin.json         # seeded admin user (gitignored)
```

All content is editable from the admin dashboard at
`/<locale>/admin/dashboard`:

- **Collection**: full CRUD, drag-free reorder, multilingual fields, status
  (available / reserved / acquired), featured flag, estimate range.
- **Biography**: add / remove / edit any section; lead and section bodies are
  edited in EN / AR / FR side by side.
- **Timeline**: reorder, highlight (used on the homepage), per-entry years.
- **Inquiries**: read / unread, delete; arrives whenever a visitor sends the
  contact form.

## Admin auth model

- `POST /api/auth/login` — verifies email + bcrypt password against
  `data/admin.json`, mints a 7-day JWT cookie (`mk_admin`, `httpOnly`,
  `sameSite=lax`, `secure` in production).
- `POST /api/auth/logout` — clears the cookie.
- All write APIs (`POST /api/collection`, `PUT /api/biography`,
  `PUT /api/timeline`, `PATCH/DELETE /api/inquiries/:id`) call
  `requireAdminOrThrow`. The dashboard layout server-side redirects to
  `/admin/login` when no session is present.
- Public reads (`GET /api/collection`, `GET /api/biography`,
  `GET /api/timeline`) are open.

## Replacing the JSON store with Postgres / Supabase

The app talks to the data layer through a single module: `src/lib/db.ts`.
To move to Postgres or Supabase, re-implement those exported functions
(`getCollection`, `upsertCollectionItem`, etc.) — no other file needs to
change.

## Design

- Damascene palette — ivory, parchment, warm gold, deep green, muted
  burgundy — defined in `tailwind.config.ts`.
- Typography: Cormorant Garamond + Playfair Display (Latin), Amiri
  (Arabic), Inter (UI).
- Layout direction (`dir`) and `lang` are set per-locale on the `<html>`
  element by `src/app/[locale]/layout.tsx`.
- Subtle Framer Motion reveals; respects `prefers-reduced-motion`.

May this archive keep the painter and his Damascus in continuous view.
