# Brooklyn Cassidy · Creator Website

Brand-facing website for **Brooklyn Cassidy**, the AI lifestyle creator by Two Valley Studio.
Its one job: turn a pitch-email click into a brand inquiry, starting with the **$500 Pilot Pack**.

© 2026 Two Valley Studio · A Fairfield Kr8tive LLC brand

---

## Stack

| Piece | Why |
|---|---|
| **React 19 + TypeScript** | Needed for the React components (Elias hero, Edge Blur Marquee, Liquid Glass tab bar). TypeScript catches mistakes before the site ships. |
| **Vite** | Fast dev server and build. Outputs a plain static site to `dist/`. |
| **Tailwind CSS v4** | All styling. Brand colors live in `src/index.css`. |
| **shadcn project layout** | `components.json` + `@/components/ui` so any shadcn or 21st.dev component drops straight in. |

## Folder map

```
brooklyn-cassidy-site/
├─ index.html                 page <head>: title, description, share image
├─ components.json            shadcn settings (tells the CLI where things go)
├─ public/                    files served as-is: img/, media-kit.pdf
└─ src/
   ├─ App.tsx                 the page, section by section
   ├─ content.ts              ← edit text, images and the form endpoint here
   ├─ index.css               Tailwind + brand colors
   ├─ lib/utils.ts            shadcn's cn() helper
   └─ components/ui/
      ├─ elias-author-hero.tsx        the hero (giant name, cut-out portrait, offer card, note to brands)
      ├─ edge-blur-marquee-hero.tsx   the moving image wall in the Concept work section
      ├─ liquid-glass-tab-bar.tsx     the floating section nav
      ├─ vitra-glass-pricing.tsx      the glass pricing cards in Rates
      └─ liquid-glass-button.tsx      glass buttons (Concept work, media kit)
   ├─ fonts.css                      self-hosted fonts (files in src/assets/fonts), no Google calls
```

## Why `components/ui` matters

shadcn (and 21st.dev, which builds on it) assumes reusable UI pieces live in `components/ui` and are imported as `@/components/ui/<name>`.
`components.json` points the shadcn CLI there, and the `@` alias in `vite.config.ts` and `tsconfig.json` points `@/` at `src/`.
Keeping every component in that one folder means:
- `npx shadcn add <component>` installs into the right place with no editing.
- Copy-pasted components (like this hero) work as-is, because their imports expect `@/components/ui/...`.
- Page code (`App.tsx`) stays separate from building blocks, so swapping or updating a component never touches page copy.

In this Vite project the real path is `src/components/ui/` (the `@` alias maps to `src/`). That is the standard shadcn layout for Vite.

## Run it on your computer (first time)

You need Node.js 20.19 or newer. Check with `node -v`. If it says "command not found", install the LTS version from nodejs.org.

```bash
cd brooklyn-cassidy-site
npm install        # one time: downloads React, Vite, Tailwind (makes node_modules/)
npm run dev        # opens a live preview at http://localhost:5173 that updates when you save
```

To make the final site files: `npm run build`. They land in `dist/`. `npm run preview` shows that build locally.

## Common edits

- **Text, pillars, gallery, steps, rules, form options:** `src/content.ts`.
- **Hero words, offers and the note to brands:** `heroProps` in `src/content.ts`. Keep the AI line in `description`.
- **Hero portrait:** `public/img/portrait-cutout.webp` (a transparent cut-out of reference 22, cropped at the chest). Swap the file to change it.
- **Hero colors:** the `.brooklyn-hero` block at the bottom of `src/index.css`. The giant-name size is set there too, because BROOKLYN is longer than the demo name.
- **Concept work wall:** `workRows` in `src/content.ts` for images; props on `<EdgeBlurMarqueeHero>` in the `Work()` block of `src/App.tsx` for motion.
- **Prices and what each plan includes:** `pricePlans` in `src/content.ts`. The Rates backdrop is `public/img/rates-backdrop.webp`.
- **Tab bar sections:** `TABS` in `src/App.tsx` (ids must match section ids).
- **Prices:** search `src/App.tsx` for the dollar amount, and update `plans` in `src/content.ts`.
- **Sample ads page (/ads):** edit `CAMPAIGNS` in `src/Ads.tsx`. Each ad is a `.mp4` plus a same-named `.webp` first picture in `public/ads/`.
- **Images:** drop a `.webp` into `public/img/` (900px wide max) and reference it with `img("name")` in `content.ts`.

## Adding more shadcn components later

```bash
npx shadcn@latest add button     # example: installs to src/components/ui/button.tsx
```

The project is already set up for it (`components.json`, `@` alias, `cn()` helper). Nothing else to install.

### Starting a project like this from scratch (for the next site)

```bash
npm create vite@latest my-site -- --template react-ts
cd my-site
npm install tailwindcss @tailwindcss/vite
# add tailwindcss() to vite.config.ts plugins, and @import "tailwindcss"; to src/index.css
# add the "@" alias to vite.config.ts, tsconfig.json and tsconfig.app.json
npx shadcn@latest init           # writes components.json and lib/utils.ts
```

## About the components

`elias-author-hero.tsx` (Elias editorial author hero) is pasted unchanged. It needs `motion` and `lucide-react` (already installed). On a desktop with a mouse it adds an ink-splash intro, depth drift and a spotlight cursor; on phones it stacks simply. The "books" card shows the offers (Pilot Pack, Monthly, Single pieces) and the self-writing letter is a note to brands with the house rules.

`vitra-glass-pricing.tsx` (Code and Chill) has four small edits, all marked `TV:` in the file, so one-time and "from" prices read honestly: a per-plan `unit` and `note`, and `decimals`, `showBilling` and `popularLabel` props. It loads only when you scroll near Rates, so its intro plays on arrival. "Choose this" pre-fills the inquiry form.

`liquid-glass-button.tsx` is pasted unchanged (needs `@radix-ui/react-slot` and `class-variance-authority`, already installed).

Not on the site: `orbit-cards-hero.tsx` and `fernly-project-dashboard.tsx` are saved in `website/component-library/` in the project files. Orbit ships stock faces and trust badges, which would read as fake fans or reviews. Fernly is an internal project board, a fit for Two Valley OS later.

`liquid-glass-tab-bar.tsx` is pasted unchanged. It appears once you scroll past the hero; tap or drag to jump to a section.


`edge-blur-marquee-hero.tsx` is by Cycloto (cycloto.com), pasted unchanged. It draws with WebGL; if a phone has WebGL off it shows a simple sliding version instead. It respects "reduce motion" settings. Our images are served from our own site, so the cross-origin (CORS) rule it mentions is already satisfied.

## Connecting the inquiry form (needs Derek's OK)

The form is in **preview mode**: it checks fields and shows a message but sends nothing.

1. In GoHighLevel (Studio sub-account), create an **Inbound Webhook** workflow trigger. Map `name`, `email`, `brand`, `website`, `plan`, `category`, `message`, tag the contact `brooklyn-website`, and add a "notify Derek" step.
2. Paste the webhook URL into `FORM_ENDPOINT` in `src/content.ts`.
3. Submit a test inquiry and confirm the contact shows up in GHL.

## Deploy to Vercel (needs Derek's OK)

1. Push this folder to a new private GitHub repo `brooklyn-cassidy-site` under `dfairfield34-art`.
2. Vercel: **Add New → Project → Import** that repo. It detects Vite: build `npm run build`, output `dist`.
3. Deploy to get a free `*.vercel.app` link. A custom domain costs money and needs DNS: quote and approval first.

## Rules this site must keep

- AI disclosure stays in the hero and footer. Concept images are unsponsored; never label them as partnerships.
- No testimonials, follower counts or results until they are real. No em dashes in copy.

## Dec 18 fix pass
- New section `04 / Every format` (src/components/ui/format-hub.tsx). Edit the six formats in `FORMATS` in App.tsx. The circuit lines are adapted from the parked crypto hero, with all badges, stats and links removed.
- Fonts now load from `src/fonts.css` + `src/assets/fonts/` (self-hosted, no Google). The old `elias-fonts.css` is gone.
- The marquee and pricing cards load as separate files when needed (smaller first download).
- Accessibility: one main landmark (Elias hero root changed from main to div, marked `TV:`), stronger small-text contrast, coral buttons use dark text.
- `component-library/` (in project files, not in the site) also holds `flash-crypto-hero.tsx` and `petal-pour-hero.tsx`. Petal pour needs four pixel-matched before/after photo pairs plus mattes, so a Brooklyn version needs new generations first.
- At launch: set `og:image` to the full https URL and add `og:url` + canonical in index.html.

## Dec 18: Halo ring (Work section)
- `03 / Concept work` is now the Halo ring (src/components/ui/halo-ring-hero.tsx, needs `three`, loads only when you scroll near it). Cards = `ringCards` in content.ts (12 scenes used twice). Background = `public/img/ring-sky.webp`, a plain sunset gradient made for it.
- Edits marked `TV:` in the component: no demo images or stats from the original author's site, wordmark is a `p` not a second `h1`, space in the name fixed.
- Stats shown are facts, not audience numbers: 12 concept scenes, 5 content pillars, 100% labeled AI. Change them in App.tsx.
- The old marquee version is still there as `WorkMarquee` in App.tsx. To switch back, render `<WorkMarquee />` instead of `<Work />`.

## Dec 18: Marquee back in Work
Derek preferred the Edge Blur marquee, so App renders `<WorkMarquee />` again. The halo ring version is still in App.tsx as `Work()` if you ever want it back (swap the two in App). ecommerce-hero.tsx was parked in the component library (stock photo and suit shop).

## Dec 18: Cleaner hero cut-out
`public/img/portrait-cutout.webp` was redone with the BiRefNet portrait model (rembg, free, runs locally) from reference 22, with hair-edge color cleanup and soft bottom/side fades. Script: `tools/portrait-cutout.py` (needs `pip install rembg` and the source PNG).
