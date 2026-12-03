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
