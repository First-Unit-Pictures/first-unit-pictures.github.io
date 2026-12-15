# First Unit Pictures — website

Static site for **First Unit Pictures**, an international film & television production studio.
One HTML page, one stylesheet, one small vanilla JS file. No framework, no dependencies.

The only "build" is Jekyll, which GitHub Pages runs for you — that is what turns the
markdown files in `_posts/` into journal entries. You never run it yourself.

Domain: `https://firstunit.pictures` · Contact: `info@firstunit.pictures`

---

## 1. Files

```
.
├── index.html                 the whole page (single page, section anchors)
├── _config.yml                site settings + "every post uses the post layout"
├── _posts/                    10 journal entries (one markdown file each)
├── _layouts/
│   └── post.html              the page a journal entry is rendered into
├── .github/workflows/pages.yml  build + deploy on every push to main
├── assets/
│   ├── style.css              all styling, design tokens at the top
│   ├── app.js                 nav state, scroll reveals, counters, menu, year
│   ├── favicon.svg            SVG favicon — red tile, white mark (light + dark chrome)
│   ├── favicon-32.png         32 px PNG fallback for older browsers
│   ├── apple-touch-icon.png   180 px iOS home-screen icon
│   ├── mask-icon.svg          Safari pinned-tab mask (tinted via the <link> colour)
│   ├── logo.svg               logo for light backgrounds (red + near-black)
│   ├── logo-light.svg         logo for dark backgrounds (used by the site)
│   └── img/
│       ├── work-01.svg        still — The Longest Night
│       ├── work-02.svg        still — Ash Country
│       ├── work-03.svg        still — Room 12
│       ├── work-04.svg        still — Thin Ice
│       ├── studio.svg         studio / soundstage image
│       └── og.png             social share card (1200 × 630)
├── CNAME                      custom domain for GitHub Pages
├── robots.txt
└── sitemap.xml                generated from the home page + every post
```

## 2. Publishing on GitHub Pages

**Step 1 — push this folder to a repository** (repo root; every path inside the site is
relative, so a project repo works as well as `<USER>.github.io`):

```bash
git init
git add .
git commit -m "First Unit Pictures website"
git branch -M main
git remote add origin https://github.com/<USER>/<REPO>.git
git push -u origin main
```

**Step 2 — set the Pages source to GitHub Actions**

Repository → **Settings** → **Pages** → *Build and deployment* → **Source: GitHub Actions**.

That is the only setting. `.github/workflows/pages.yml` is already in the repo, so the
first push to `main` builds and publishes the site. Nothing to install, no tokens, no
secrets.

After each push you can watch the run under the **Actions** tab; the deploy takes about
a minute. Re-run it by hand any time with *Run workflow*.

> `Deploy from a branch` also works (Pages runs the same Jekyll build there), but the
> Actions workflow is the one wired up here and gives you build logs.

**Step 3 — custom domain `firstunit.pictures`**

The `CNAME` file already contains `firstunit.pictures`.
On GitHub: Settings → Pages → **Custom domain** → `firstunit.pictures` → Save →
tick **Enforce HTTPS** once the certificate is issued.

At your DNS provider, for an apex domain:

| Type  | Name  | Value |
|-------|-------|-------|
| A     | `@`   | `185.199.108.153` |
| A     | `@`   | `185.199.109.153` |
| A     | `@`   | `185.199.110.153` |
| A     | `@`   | `185.199.111.153` |
| CNAME | `www` | `<USER>.github.io` |

(AAAA records for IPv6: `2606:50c0:8000::153`, `…:8001::153`, `…:8002::153`, `…:8003::153`.)

DNS propagation can take up to 24 hours; the HTTPS certificate is issued automatically
after that and may take another hour.

## 3. Writing a journal post

Drop a markdown file in `_posts/`. The name **must** start with the date, and the rest of
the name becomes the URL:

```
_posts/2026-12-10-the-last-ten-days-of-a-mix.md
     └── date ──┘└── slug → /journal/the-last-ten-days-of-a-mix/
```

`_posts/any-title-datetime.md` will **not** be picked up — Jekyll only reads
`YYYY-MM-DD-title.md`. Push the file and it appears in the Journal section of the home
page, newest first, and gets its own page. No list to edit, no code to touch.

The file starts with front matter, then ordinary markdown:

```markdown
---
title: "Ash Country: six hours of television in nineteen days"
date: 2026-10-08 09:00:00 +0000
category: Production
summary: "Three units, one sandstorm and a convoy that never stopped moving."
---

Twenty-six weeks of prep, nineteen days of principal photography, three units and one
sandstorm.

## A schedule built around light, not pages

- Two days lost to a sandstorm
- One location abandoned, replaced with a better one
```

| Field | Required | What it does |
|---|---|---|
| `title` | yes | Headline on the card and the post page |
| `date` | yes | Sorting and the date shown; also fixes the URL date if it differs from the filename |
| `category` | no | Small orange label on the card (`Production`, `Festival`, `Craft`…) |
| `summary` | no | One-sentence teaser on the card; falls back to the first paragraph |
| `image` | no | Absolute or site-relative image used as the social share image |

Headings, lists, bold/italic, links, blockquotes, code and images are all styled —
`_layouts/post.html` is the template if you ever need to change the surrounding page.
Deleted posts are deleted; nothing else references them.

## 4. Previewing locally

Jekyll has to run for the journal to appear, so double-clicking `index.html` is no longer
a faithful preview (you would see the raw Liquid tags). Two options:

```bash
gem install jekyll bundler     # once, needs Ruby
jekyll serve                   # then open http://127.0.0.1:4000
```

or simply push and let GitHub Pages build — the run takes about a minute.

## 5. Editing content

Almost everything is text inside `index.html`, in the same order it appears on the page:

| Section | What to look for |
|---|---|
| Nav, buttons | `header.nav` |
| Hero headline, intro, format links | `section.hero` |
| Production slate card (titles, status, progress %) | `section.hero .slate` |
| Scrolling credit strip | `.marquee__track` |
| Statement / orb | `section.statement` |
| Six capability cards | `section#capabilities .bento` |
| Selected work tiles | `section#work .work` |
| Five process steps | `section#process .steps` |
| Numbers | `section.numbers` |
| About the studio | `section#studio` |
| Journal list | `section#journal` (the list itself comes from `_posts/`) |
| Contact block | `section#start` |
| Footer | `footer.footer` |

Colours, spacing, radii and type scale are CSS custom properties at the top of
`assets/style.css` under `:root`. Change `--accent` for the warm highlight colour,
`--blue` / `--violet` / `--teal` for the animated background.

### Replacing the placeholder stills

The five images in `assets/img/` are self-contained, hand-built SVG scenes — they ship
with the repo, need no network, and will not break. To use real film stills instead:

1. Export a still at 16:9 (e.g. 1600 × 900) as `.jpg`, ideally under ~300 kB.
2. Drop it in `assets/img/`.
3. Change the `src` in the matching `<img>` tag in `index.html` (and its `alt` text).

For the studio image, the target ratio is 4:5 on desktop and 16:10 on mobile
(`object-fit: cover` handles the crop).

### The logo and favicon

The monogram is a three-path SVG, so it recolours cleanly. Two versions ship:

- `assets/logo-light.svg` — red brackets `#e33a2e` with an off-white centre stroke, for
  the dark site (header, footer and every post page).
- `assets/logo.svg` — red `#d6241f` with a near-black centre stroke, for light
  backgrounds (press kits, invoices, a white slide).
- `assets/mask-icon.svg` — the mark alone in black for Safari pinned tabs; Safari
  applies the `color` from its `<link rel="mask-icon">` tag (`#d6241f`).

The favicon is a solid red tile with a white mark rather than a transparent mark, so it
stays legible on both light and dark browser chrome. It is used at 16–32 px; the tiny
sizes were checked, and the 32 px PNG plus 180 px Apple touch icon are there for
browsers and devices that do not take SVG icons. If you change the brand red, update
the `fill` values in all five files (and `--accent` in `style.css` if the UI accent
should follow it). The social card `assets/img/og.png` also carries the mark; rebuild it
if the logo changes substantially.

### YouTube channel and showreel

The official channel is [`youtube.com/@FirstUnitPictures`](https://youtube.com/@FirstUnitPictures).
It is linked from the "Watch on YouTube" button in the Selected work section, from the
footer, from every journal post, and from several posts in `_posts/`. If the handle ever
changes, search the repo for `@FirstUnitPictures` (it appears in `index.html`,
`_layouts/post.html` and the posts) and replace it.

The work tiles themselves still open an email draft to request a screener, because a
static site has no embedded video. When you have a reel to play inline:

- Vimeo / YouTube: replace the `<a class="tile">` wrapper with your embed, or have the
  play button open the link in a new tab (`target="_blank" rel="noopener"`).
- Self-hosted MP4: use `<video class="tile__video" src="…" muted loop playsinline>` inside
  the `<figure>` — the figure already crops and rounds it.

## 6. How the interactive parts work

- **No forms, no backend.** Every call to action is a `mailto:`, `tel:` or link to the
  YouTube channel — nothing to break, nothing to get spammed, no data stored.
- **Hero production slate** — pure HTML/CSS. Progress bars animate when the card is
  revealed (`.slate.is-in`) and each row carries its own `--p` percentage and `--d`
  delay; edit the three `<li>` rows in `index.html` to change titles, status or progress.
- **Reveal animations** — `IntersectionObserver`; elements start visible if the visitor
  prefers reduced motion, or if JS fails entirely (progressive enhancement). The CSS-only
  process timeline and card hover effects use modern scroll-driven animations where
  supported and fall back to a plain static state.
- **Counters** — animate once when scrolled into view.
- **Scroll progress bar**, sticky nav, mobile menu, card hover spotlight — small vanilla
  JS, no libraries.

## 7. Accessibility & performance notes

- Semantic landmarks, labelled controls, visible focus rings, skip link.
- `prefers-reduced-motion` disables every animation and hides the film-grain overlay.
- Images use `loading="lazy"` below the fold; the page is a single HTML file plus one
  CSS and one JS request.
- Google Fonts (Schibsted Grotesk + JetBrains Mono) are the only external requests.
  To be fully self-contained, download the woff2 files and swap the `<link>` for
  local `@font-face` rules in `assets/style.css`.

## 8. Browser support

Current Chrome, Edge, Firefox and Safari. Uses `backdrop-filter`, CSS masking,
`clamp()` and `:focus-visible` — all degrade gracefully; nothing depends on them for
the content to be readable.

---

© First Unit Pictures. All rights reserved.
