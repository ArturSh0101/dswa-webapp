# Diginnovain — web development outsourcing website

Next.js 13 (App Router) marketing site in **English, Armenian and Russian**.
Clean white + ocean blue/teal design (Inter + Noto Sans Armenian) with a full-width showreel image,
big project images, and: kinetic hero headline, mouse-parallax 3D dashboard
over a rotating rainbow orb, scroll-lit manifesto text, crossed marquee ribbons, 3D-tilting case-study cards,
cursor-spotlight cards, magnetic buttons, cursor glow, scroll progress bar and count-up stats.
All motion switches off for visitors with `prefers-reduced-motion`.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000  → redirects to /en, /hy or /ru
npm run build && npm start
```

## Languages

| URL | Language |
| --- | --- |
| `/en/...` | English |
| `/hy/...` | Armenian (Հայերեն) |
| `/ru/...` | Russian (Русский) |

- Visiting `/` (or any path without a language) redirects to the visitor's saved choice, then their
  browser language, then English — see `src/middleware.ts`.
- The globe button in the header switches language and remembers the choice in a cookie.
- **All text** is in `src/i18n/dictionaries/en.ts`, `hy.ts`, `ru.ts`. TypeScript checks that every
  language has exactly the same keys as English, so nothing can be forgotten.
- To add a language (e.g. French): copy `en.ts` to `fr.ts`, translate it, then add `"fr"` to
  `locales` and `localeNames` in `src/i18n/config.ts` and register it in `src/i18n/index.ts`.

## Where to edit things

| What | File |
| --- | --- |
| All translatable copy (services, case studies, FAQ, form…) | `src/i18n/dictionaries/*.ts` |
| Company details, rating, tech stack, project images | `src/content/site.ts` |
| Project / showreel images (replace with real ones) | `public/images/work/*-{size}.webp` |
| Design system (colours, type, spacing, components) | `src/styles/site.css` |
| Page sections | `src/components/site/Sections.tsx` |
| Header + language switcher / footer | `src/components/site/Header.tsx`, `Footer.tsx` |
| Scroll reveal, spotlight, magnetic buttons, count-up | `src/components/site/Reveal.tsx` |
| Contact form → email | `src/components/site/ContactForm.tsx`, `src/app/api/mail/route.ts` |

> Case studies, project images, stats and the rating are SAMPLE content — replace them with real data before publishing.
> The privacy policy and terms pages are still English-only.

The contact form needs `NODE_MAILER_EMAIL`, `NODE_MAILER_PASSWORD` and `NODE_MAILER_TO` in `.env`.

## Performance notes

- Images come in several sizes (`-800/-1400/-2000.webp`, showreel `-1000/-1600/-2400`, phone showreel
  `-600/-900/-1200`); the browser downloads only the size it needs. When you replace an image, export the
  same sizes (or run `tools/image-generator`).
- Background glows are static gradients, looping animations pause when off-screen, and far-down sections
  are skipped by the browser until you scroll near them (`content-visibility`).
- The Armenian font is only downloaded on pages that contain Armenian text.

## SEO and AI search (Google, ChatGPT, Claude, Perplexity)

Built in:

| What | Where | Why |
| --- | --- | --- |
| Title, description, canonical URL and `hreflang` links (en/hy/ru + x-default) on every page | `src/lib/seo.ts` → `buildMetadata` | Each language version is indexed separately and linked together |
| Structured data (JSON-LD): Organization, WebSite, Service, ItemList, FAQPage, BreadcrumbList | `src/lib/seo.ts`, `JsonLd.tsx` | Helps Google rich results and lets AI assistants read who you are and what you offer |
| One page per service (`/en/services/agentic-ai-development` …) | `src/app/[lang]/services/[slug]` | Specific pages rank for specific searches ("agentic AI development company") |
| `robots.txt` explicitly allowing Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot … | `src/app/robots.ts` | These crawlers decide whether you appear in AI search answers |
| `sitemap.xml` with all 42 pages | `src/app/sitemap.ts` | Lets search engines discover every page |
| `llms.txt` — plain summary of the company for AI assistants | `src/app/llms.txt/route.ts` | Generated from the English copy, always in sync |
| Social preview image | `public/og.png` | Shown when links are shared and in some results |

Set `NEXT_PUBLIC_SITE_URL` if the domain is not `https://www.diginnovain.com`.

After deploying (these steps happen outside the code and matter most):

1. Add the site to **Google Search Console** and **Bing Webmaster Tools**, and submit `/sitemap.xml` in both.
2. Put your real LinkedIn and other profile links in `src/content/site.ts` (`socials`).
3. Replace the sample case studies, stats and rating with real ones.
4. Create or claim profiles on Clutch, GoodFirms and LinkedIn with the same name, description and website.
5. Publish useful articles over time (e.g. "AI integration vs. agentic AI: which do you need?").

## Book a call

Visitors can book a 30-minute call from the header ("Book a call"), the mobile menu, the hero,
the closing section, the contact page and every service page. Any link with a `data-book`
attribute (or a URL ending in `#book`) opens the booking window.

- **Availability** is set in `src/content/site.ts` → `booking` (time zone `Asia/Yerevan`,
  Monday–Friday, 10:00–19:00, 30-minute slots, at least 12 hours' notice, up to 60 days ahead).
  Visitors see the times converted to their own time zone.
- **Booking** posts to `/api/calendar`, which checks the slot is valid and emails a calendar
  invite (`.ics`) to the visitor and their guests, with a hidden copy to `NODE_MAILER_TO`.
- **Environment variables** (`.env`): `NODE_MAILER_EMAIL`, `NODE_MAILER_PASSWORD` (Gmail app password),
  `NODE_MAILER_TO`, and `GOOGLE_MEET_URL` (the meeting link put in every invite).
- Bookings are not checked against your real calendar. If two people pick the same time,
  reply to one of them to reschedule, or connect a scheduling service later.

## Email troubleshooting (contact form and bookings)

1. **Check the server:** open `https://your-site/api/mail` in a browser. It reports missing settings or
   whether Gmail accepts the login (sends nothing, shows no secrets).
2. **Check locally:** `npm install && npm run test:mail` logs in with your `.env` and sends one test email.
3. **On the hosting server** (Vercel, etc.) add `NODE_MAILER_EMAIL`, `NODE_MAILER_PASSWORD`, `NODE_MAILER_TO`
   and `GOOGLE_MEET_URL` as environment variables and redeploy — `.env` is git-ignored and is not uploaded.
4. Failures are logged as `[mail:contact]` / `[mail:booking]` with a plain-language reason.
5. If sending succeeds but nothing arrives, check spam/quarantine on the `NODE_MAILER_TO` mailbox.
