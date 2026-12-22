# The Public Eye Media — Prototype

A visual **prototype** of the redesigned news platform described in
`The_Public_Eye_Media_System_Design_Document.pdf`
(thepubliceyemedia.com). News content is **real, current Ghana reporting** —
rewritten in our own words from established outlets (MyJoyOnline, Ghanaian
Times, 3News, GhanaWeb, NewsGhana, GNA) with a source link on every article
— plus Ghana-focused categories, a breaking-news ticker, trending, article
pages, likes, comments and a secret admin area.

Built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS**, matching
the technical recommendation in the design brief.

---

## Quick start

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm run start    # serves the optimized build on :3000
```

> Node 18.18+ / 20+ recommended. This prototype was developed and verified on
> Node 22.

---

## What's included

**Public site**
- `/` — Homepage: breaking-news ticker, hero + secondary featured stories,
  category shortcuts, latest grid, "Most Read" sidebar, subscribe card.
- `/category/[slug]` — Section pages (Ghana, Governance, Business, Sports,
  Entertainment, Opinion, World, Health, Education, Technology,
  Crime & Justice).
- `/article/[slug]` — Article page: headline, category, author, date, featured
  image, **responsive YouTube embed**, Like button, Share buttons
  (WhatsApp / X / Facebook / Copy link), comments, related stories.
- `/search?q=` — Client/server search across titles, excerpts and bodies.
- `/about`, `/contact`, `/privacy` — Static info pages.
- `404` — Custom not-found page.

**Secret admin area**
- `/pe-secure-desk` — Non-obvious admin path (never `/admin` or `/wp-admin`).
  Real authentication required (see Accounts below) → Dashboard with quick
  stats, Posts manager, Categories manager, Comment moderation, a
  "New Post" editor, and an admin-only **Users** tab.

**Branding**
- Logo recreated from the brief as scalable inline **SVG**
  (`src/components/Logo.tsx`): bold red circle with "THE PUBLIC" in white,
  black "EYE" wordmark, and a simple eye icon.
- Primary red `#E30613`, near-black `#111111`, soft grey `#F5F5F4`, gold accent
  — defined in `tailwind.config.ts`.
- Tagline: **"Watching What Matters"** / **"The Public's Eye on Ghana"**.

**News content & publishing**
- Articles live in the Supabase `public.pe_articles` table (Row Level
  Security: anyone can read *published* rows; staff can read drafts and
  write). The public site reads through `src/lib/news.ts`, which falls back
  to the bundled articles in `src/lib/data.ts` when Supabase is unavailable.
- Staff publish from the Secure Desk → **Posts** tab (admins and editors):
  create, edit, delete, draft/publish, featured/breaking flags, and a block
  editor (paragraph / heading / quote / list). Writes go through
  `/api/staff/articles` (staff-session verified, service-role writes).
- Featured images are local illustrative photos in `public/images/`; swap for
  rights-cleared newsroom photos / Cloudinary later. The `Thumbnail`
  component still generates branded placeholder art when an article has no
  image.

---

## Accounts, roles & authentication (Supabase Auth)

- **Sign-in:** the hidden `/pe-access` page (direct URL only — no sign-in
  button or link is shown anywhere on the public site) for site users,
  editors and administrators. There is **no public registration**; the
  administrator creates every account.
- **Roles:** `admin` (full control), `editor` (Secure Desk access), `user`
  (site account) — stored in `public.pe_users` (Postgres + RLS), identity in
  Supabase Auth.
- **Create users:** Secure Desk → **Users** tab (admin only). New accounts
  get the default first-login password `12345678`, are flagged
  `must_change_password`, and must set their own password before accessing
  anything. The admin can also change roles, **suspend / unsuspend**
  accounts, **reset passwords** (back to `12345678`, forced change) and
  **delete** accounts (never themselves or the last active administrator).
- **First login:** flagged users are funnelled to `/change-password` until
  they set their own password — no other page is reachable until then.
- **Change own password:** header account menu → *Change password*, or the
  `/account` page. The current password is required and verified
  server-side (`POST /api/me/change-password`) — editors and users can
  change their own passwords, admins reset others'.
- **Idle logout:** every signed-in session (admin, editor and user) signs
  out after **5 minutes** of inactivity, with a 60-second warning. The
  Secure Desk, `/account` and `/change-password` all demand a login.
- **First administrator:** `admin@thepubliceyemedia.com` with default
  password `12345678` (forced change at first login). A token-guarded
  `/setup` page exists as a bootstrap fallback only while no admin exists.
- **Env vars:** `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`,
  `SUPABASE_SERVICE_ROLE_KEY` (server-only), `PE_SETUP_TOKEN` — see
  `.env.example`. Set them in Vercel for production.

## Changing the secret admin path

The admin route lives at `src/app/pe-secure-desk/page.tsx`. To rename it:

1. Move the folder `src/app/pe-secure-desk` to your new path, e.g.
   `src/app/pe-portal-9f2a` (keep it non-obvious).
2. Update `SITE.adminPath` in `src/lib/data.ts` so it stays in sync (used in the
   admin header and anywhere you link to it).

In production, also protect this route with real authentication, rate limiting
on login/comments, and regular backups (see the design doc's Security section).

---

## From prototype to production

Accounts and article publishing already run on Supabase. Remaining
production work per the brief:

- **Database:** ✅ done for articles (`pe_articles` + RLS) and users
  (`pe_users`). Comments and likes are still browser-local — move them to
  Supabase next.
- **Auth:** ✅ done — Supabase Auth with admin/editor/user roles, forced
  first-login password change (default `12345678`), admin-managed accounts
  (create / role / suspend / reset / delete), self-service password changes
  with current-password verification, and global 5-minute idle logout.
- **Media:** use Cloudinary (or similar) for image optimization; YouTube stays
  as direct embeds.
- **Deploy:** Vercel for the frontend + managed Postgres.

---

## Notes

- Interactive bits (Likes, Comments) persist in the browser via
  `localStorage`; they don't hit a server.
- Articles carry no `youtubeId` by default. Add a real `youtubeId` to an
  article in `src/lib/data.ts` to embed its video footage.
- A build-time dependency advisory exists for the `postcss` version bundled
  inside Next.js (not user-facing at runtime). For production, move to Next.js
  15/16 and update pages to the async `params`/`searchParams` API.
