# Assessment & Recommendations — Making *The Public Eye Media* More Like CDR Africa

**Prepared for:** Mr. Johnson (Owner, The Public Eye Media)
**Date:** 15 December 2026
**Benchmark site reviewed:** [cdrafrica.com](https://cdrafrica.com) — "Stories Without Borders"
**Current build:** Next.js 14 prototype, live at `thepubliceyemedia.vercel.app`

---

## 1. What CDR Africa actually is (the patterns worth copying)

CDR Africa is a modern, **pan-African** digital newsroom "from our newsroom in Accra" covering Ghana **and** Africa + the diaspora. Its success comes less from flashy tech and more from disciplined **editorial architecture** and **light, fast pages**. Key observed patterns:

| Element | How CDR Africa does it |
|---|---|
| **Brand/positioning** | Tagline "Stories Without Borders"; pan-African scope, strong social presence (Snapchat, promo videos, a "return" rebrand campaign). |
| **Section taxonomy** | 9+ sections: Entertainment, Business, **Governance**, Crime & Justice, Sports, Health, Education, World, Technology. Wider than a typical Ghana-only site. |
| **Homepage** | A lead story → a "Latest" stream → then **stacked per-section modules** ("More from Governance", "More from Sports", …), each linking to the full section. Long, scrollable, modular. |
| **Article page** | Category breadcrumb, date **+ time + GMT**, "Written by CDR AFRICA" house byline, **"X min read"**, big featured image with caption, structured H2 sub-heads, a **newsletter block at the end**, and a "More from [Category]" related grid. |
| **Freshness signals** | Relative timestamps ("5 hours ago", "16 hours ago") alongside dates — creates urgency. |
| **Newsletter** | Prominent, repeated capture ("The headlines, by email") — homepage and end of every article. |
| **Performance** | Explicitly "light pages" for readers on mobile data; images served from a **CloudFront CDN** (`d3idwhk9mxzcv6.cloudfront.net`). |
| **Monetisation** | Direct-sold ad placements, **no third-party trackers**, honest click reporting — a privacy-conscious, brand-safe pitch. |
| **SEO posture** | Clearly built for Google News / Discover (structured, fast, image-led, consistent bylines). |

---

## 2. Gap analysis — Public Eye today vs CDR Africa

| Feature | CDR Africa | The Public Eye (current) | Verdict |
|---|---|---|---|
| Sections | 9 (incl. Health, Education, Technology, Crime & Justice, Governance) | 7 (Ghana, Politics, Business, Sports, Entertainment, Opinion, World) | **Gap** — too narrow |
| Homepage | Modular per-section modules + Latest stream | Hero + Latest grid + Most Read sidebar | **Gap** — less session depth |
| "Politics" label | "Governance" (accountability framing) | "Politics" | Minor — rename advised |
| Reading time | Shown ("4 min read") | Shown in byline | ✅ Already there |
| Freshness | "5 hours ago" relative + date | Absolute date only | **Gap** |
| Newsletter | Prominent, repeated | Small sidebar card only | **Gap** |
| End-of-article CTA | Newsletter + "More from X" | Related grid only | **Gap** (newsletter missing) |
| Likes / Comments / Share | Not visible (broadcast model) | Fully built + secret admin moderation | ✅ **Public Eye advantage** |
| Brand identity | Distinct, lifestyle/pan-African | Strong red `#E30613` + eye logo, watchdog tone | ✅ Strong |
| Secret admin | n/a | Built (`/pe-secure-desk`) | ✅ **Public Eye advantage** |
| SEO structured data | News/Publisher schema implied | Basic OpenGraph only | **Gap** |
| Image delivery | CloudFront CDN | Local SVG placeholders | **Gap** (expected for prototype) |
| Scope | Pan-African + diaspora | Ghana-focused (per brief) | Keep Ghana core; add Africa desk |

---

## 3. Recommendations (prioritised)

### P1 — Adopt CDR's homepage architecture (biggest win)
Replace the single "Latest grid + Most Read" with **CDR-style modular sections**:
1. Breaking/lead story (keep the red breaking ticker — it's a Public Eye differentiator).
2. A "Latest" stream (newest first).
3. **Stacked "More from [Section]" modules** for each category, each with a link to the full section.
This is the single change most likely to increase **session depth** (readers staying for 2–3 stories), which CDR and Ghana SEO experts cite as the key to ad revenue and Google visibility.

### P2 — Expand the section taxonomy
Add **Health, Education, Technology, Crime & Justice**; rename **Politics → Governance**; keep **Ghana** as the national desk and **Opinion** (Public Eye's brief wants it; CDR under-uses it). Add an **Africa/World** desk so the site can credibly cover the region like CDR without losing its Ghana root.

### P3 — Add freshness + reading-time signals
Show **"x hours ago"** relative timestamps (CDR-style) next to dates, and keep "X min read" on cards and articles. Urgency drives clicks.

### P4 — Make the newsletter unavoidable (like CDR)
Add a prominent **inline newsletter block** at the end of every article and a sticky/hero newsletter slot on the homepage. This is how CDR compounds its audience — and it's free vs ad dependence.

### P5 — Harden SEO for Google News / Discover
Add **NewsArticle + Organization (publisher) JSON-LD structured data**, an `Author`/`Person` block, a `sitemap.xml`, `robots.txt`, and consistent `NewsArticle` OpenGraph. A Ghana news site that isn't in Google News/Discover is effectively invisible (per EnspireFX's Ghana media analysis). This is the technical equaliser to CDR.

### P6 — Production media pipeline
Swap local SVG placeholders for a **Cloudinary / CDN image pipeline** (per the original design doc) with Next.js `<Image>` optimisation, so pages stay light on mobile data — exactly CDR's "light pages" promise.

> **Status (Dec 2026): implemented.** Articles now carry a featured `image` (with alt text + credit) rendered through Next.js `<Image>` — AVIF/WebP formats, responsive `srcset`, lazy loading, and a 30-day edge cache (`minimumCacheTTL`). Hero images are captioned CDR-style, and the photo also feeds OpenGraph/Twitter cards + NewsArticle JSON-LD. The branded SVG artwork is retained as an automatic fallback for articles without a photo, so the site never shows a broken image. `res.cloudinary.com` is allow-listed in `next.config.mjs`, so moving newsroom photos to Cloudinary needs no code changes. Remaining: replace the AI-generated demo photos with real newsroom photography, and add photos for the articles not yet covered.

### P7 — Monetisation model
Mirror CDR's **direct-sold, tracker-free** ad pitch: define clear homepage + article ad slots, no third-party trackers, honest reporting. For a accountability brand this is both ethical and a selling point.

---

## 4. What NOT to copy (keep Public Eye's edge)

- **Keep Likes / Comments / Share + secret admin.** CDR is a broadcast model with no visible reader engagement. Public Eye's brief explicitly wants reader comments/likes and a secure admin — that's a community advantage. Just keep the light moderation already built.
- **Keep the watchdog identity.** "Watching What Matters" / "The Public's Eye on Ghana" is a sharper, trust-building position than generic pan-African lifestyle. Don't dilute it to chase CDR's vibe.
- **Keep Ghana at the core.** Adopt CDR's *architecture and breadth*, not its loss of national focus.

---

## 5. Proposed implementation order (if approved)

1. **Homepage rebuild** → modular section modules + Latest stream (P1, P2).
2. **Article page** → add newsletter CTA + reading-time + relative timestamps (P3, P4).
3. **SEO layer** → JSON-LD, sitemap, robots (P5).
4. **Media pipeline** → Cloudinary + Next/Image (P6).
5. **Ad slots + monetisation page** (P7).

> All of the above can be layered onto the existing Next.js prototype without a rebuild. No database change needed for the front-end work; the Supabase/Postgres step from the design doc remains the path to replace demo data.

---

*Note: cdrafrica.com content was reviewed as reference material only. This assessment compares public structure and UX patterns, not private business data.*
