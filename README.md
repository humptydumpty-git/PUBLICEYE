# The Public Eye Media — Prototype

A visual **prototype** of the redesigned news platform described in
`The_Public_Eye_Media_System_Design_Document.pdf`
(thepubliceyemedia.com). It uses realistic **demo data** — latest news,
Ghana-focused categories, breaking-news ticker, trending, article pages with
YouTube embeds, likes, comments and a secret admin area.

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

**Demo data**
- 12 Ghana-focused sample articles in `src/lib/data.ts`, including **3 with
  YouTube embeds** (the brief asked for at least two).
- Placeholder thumbnails are generated locally (`Thumbnail.tsx`) so nothing
  depends on external image hosts — swap for real photos / Cloudinary later.

---

## Accounts, roles & authentication (Supabase Auth)

- **Sign-in:** `/login` for everyone — site users, editors and administrators.
  There is **no public registration**; the administrator creates every account.
- **Roles:** `admin` (full control), `editor` (Secure Desk access), `user`
  (site account) — stored in `public.pe_users` (Postgres + RLS), identity in
  Supabase Auth.
- **Create users:** Secure Desk → **Users** tab (admin only). A temporary
  password is generated, shown once to copy, and the account is flagged
  `must_change_password`.
- **First login:** flagged users are funnelled to `/change-password` until
  they set their own password.
- **Change own password:** header account menu → *Change password*, or the
  `/account` page.
- **Reset a forgotten password:** Secure Desk → Users → *Reset password*
  (admin only) — sets a new temporary password and forces a change at next
  login.
- **Idle logout:** the Secure Desk signs staff out after **5 minutes** of
  inactivity (with a 60-second warning).
- **First administrator:** seeded as `admin@thepubliceyemedia.com` (forced
  password change at first login). A token-guarded `/setup` page exists as a
  bootstrap fallback only while no admin exists.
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

This prototype is intentionally backend-free (in-memory demo data) so it runs
anywhere. To make it production-ready per the brief:

- **Database:** add PostgreSQL via Prisma/Drizzle on Supabase, Neon or Railway
  (free tier), and replace the functions in `src/lib/data.ts` with queries.
- **Auth:** ✅ done — Supabase Auth with admin/editor/user roles, forced
  first-login password change, admin-managed accounts + resets, and 5-minute
  idle logout on the Secure Desk. NextAuth/cookie sessions can replace the
  client session later if stricter server-side enforcement is needed.
- **Media:** use Cloudinary (or similar) for image optimization; YouTube stays
  as direct embeds.
- **Deploy:** Vercel for the frontend + managed Postgres.

---

## Notes

- Interactive bits (Likes, Comments) persist in the browser via
  `localStorage` for the demo; they don't hit a server.
- The YouTube IDs in the demo data are placeholders — replace
  `youtubeId` values in `src/lib/data.ts` with real footage.
- A build-time dependency advisory exists for the `postcss` version bundled
  inside Next.js (not user-facing at runtime). For production, move to Next.js
  15/16 and update pages to the async `params`/`searchParams` API.
