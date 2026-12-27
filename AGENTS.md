# Crackbot website — agent notes

Static Astro site for crackbot.in. Deployed by Vercel on every push to `main`; other branches get preview URLs.

## Hard rules (security)
- **Static only.** `output: 'static'`. No SSR, API routes, middleware, forms, auth, databases or cookies on this site. Anything dynamic (CRM, dashboards) is a separate app on its own subdomain.
- **Almost no client JavaScript.** The only script is `public/theme.js` (theme toggle). CSP is `script-src 'self'`: no inline scripts, islands, analytics or third-party embeds.
- **Animations, if any, are SVG/CSS only** and must stay still under `prefers-reduced-motion`.
- **No inline styles.** CSP is `style-src 'self'`. Put CSS in `src/styles/global.css`; don't use `style=""` or `define:vars`.
- **No external requests.** No CDN fonts, images or scripts. Fonts are system stacks; images are local SVG.
- **Dependencies:** only `astro`. Add a package only with a strong reason. Versions are pinned exactly (`.npmrc` save-exact, ignore-scripts). Prefer releases at least 2 weeks old. Run `npm audit` before merging.
- **Overrides:** `package.json` forces patched `css-select`, `css-what` and `domutils` because svgo (via astro) still asks for vulnerable versions. Remove them once svgo updates.

## Layout
- `src/content/research/*.md` — research posts (schema in `src/content.config.ts`).
- `src/data/site.ts` — site facts, nav, topics, principles. Only real, monitored addresses.
- `public/.well-known/security.txt` — renew `Expires` before 2027-11-07.

## Writing style
Plain, modest, first-person plural. No em dashes. No hype or grand claims. Keep policies short. Public emails are support@ and researcher@ only; never put admin@ or development@ on the site.

## Look
- Black, white and evidence-marker yellow (`--mark`). Yellow means "look here": highlights, numbered markers, and the ground under a sample. No other accent colours.
- The picture on a page is real analysis: a log, header or sample, marked up. No shields, padlocks, glows, neon grids or generated cover art.
- `Exhibit.astro`: the marked-up phishing email on the home page. `src/data/sample-log.ts`: the internship task, also served at `/join/access-log.txt`. Both are invented and say so; use only reserved domains and addresses (`.example`, RFC 5737).
- No small uppercase labels above headings, no decorative 01/02/03.

## Internships
- `INTERNSHIP` in `src/data/site.ts`: `open` turns applications on or off across the site; `terms` (pay, length, hours) show only when filled in. Never guess them.
- Applications arrive by email at support@. Don't publish the answer to the task.

## Analytics
GoatCounter via a cookie-free pixel, set `goatcounter` in `src/data/site.ts` and add the GoatCounter host to `img-src` in the CSP. No other trackers.
