# The Greenery

Frontend marketing site for **The Greenery Hotel and Resort** in Baliwag, Bulacan — Next.js, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Stack

- Next.js App Router
- Tailwind CSS v4
- Framer Motion
- Typed content in `src/content/` (swap for a CMS later)

Photography is Unsplash placeholders referenced from content modules. Replace URLs in `src/content` with official estate photos when available.

Inquiry forms are frontend-only: validation, success state, `sessionStorage`, and a mailto draft to `rooms.thegreenery@gmail.com`.

---

## Progress

### Phase 1 — Frontend site (done)

Static marketing site with inquiry booking. No backend.

| Area | Status | Notes |
| --- | --- | --- |
| Scaffold (Next.js, Tailwind, fonts, tokens) | Done | Ivory / forest / leaf / brass palette |
| Layout chrome | Done | Announcement bar, sticky header, mobile nav, footer, newsletter |
| Content modules | Done | `src/content/` — rooms, dining, venues, experiences, gallery, site |
| Home | Done | Hero, intro, icon row, Stay/Dine/Gather, signature places, dining, events, inquiry strip |
| Stay | Done | Listing + 4 details: hotel room, single villa, corporate, grand villa |
| Dining | Done | Listing + Verdure, Matsuri, Fortune |
| Experiences | Done | Pools, gazebo, lighthouse, barn, lake, casino (restrained) |
| Events | Done | Six venues + plan-your-event CTA |
| Book / Contact / Getting here | Done | Inquiry form with dates, guests, room, intent |
| About / Gallery / House rules / Privacy | Done | Gallery filters + lightbox |
| Motion + SEO | Done | Page fade, scroll reveals, sitemap, robots, JSON-LD |

**Routes shipped**

- `/` `/stay` `/stay/[slug]` `/dining` `/dining/[slug]` `/experiences` `/events`
- `/book` `/contact` `/getting-here` `/about` `/gallery` `/house-rules` `/privacy`

### Phase 2 — Inquiry API + email (not started)

- `POST /api/inquiries` to `rooms.thegreenery@gmail.com`
- Spam honeypot
- Confirmation email to the guest

### Phase 3 — CMS (not started)

- Headless CMS (Sanity or Contentful) for copy, rates, and photos
- Replace `src/content/*.ts`

### Phase 4 — Live booking (not started)

- Availability / channel manager only if operations want it
- Until then, inquiry stays the product

### Phase 5 — Staff admin (not started)

- Inquiry inbox, event leads, gallery upload, auth

---

## Next up

1. Swap Unsplash placeholders for official Facebook / Instagram photos (`src/content` image URLs).
2. Confirm live rates and restaurant hours with the resort, then update `src/content/rooms.ts` and `src/content/dining.ts`.
3. Phase 2: wire the inquiry form to email without changing the UI.
4. Publish to GitHub (commit the site, then **Publish Branch** in Cursor Source Control).
