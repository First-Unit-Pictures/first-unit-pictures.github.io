# First Unit Pictures — website

Static site for **First Unit Pictures**, an international film & television production studio.
No build step, no dependencies, no framework. Plain HTML + CSS + a 3 kB vanilla JS file.
Every file is served exactly as it sits in this repository, so GitHub Pages can host it directly.

Domain: `https://firstunit.pictures` · Contact: `info@firstunit.pictures`

---

## 1. Files

```
.
├── index.html              the whole page (single page, section anchors)
├── assets/
│   ├── style.css           all styling, design tokens at the top
│   ├── app.js              nav state, scroll reveals, counters, brief form
│   ├── favicon.svg         browser icon
│   └── img/
│       ├── work-01.svg     still — The Longest Night
│       ├── work-02.svg     still — Ash Country
│       ├── work-03.svg     still — Room 12
│       ├── work-04.svg     still — Thin Ice
│       ├── studio.svg      studio / soundstage image
│       └── og.png          social share card (1200 × 630)
├── CNAME                   custom domain for GitHub Pages
├── .nojekyll               tells Pages to skip the Jekyll build
├── robots.txt
└── sitemap.xml
```

## 2. Preview locally

Open `index.html` in a browser — that works. If you want a real HTTP server
(more accurate for path handling):

```bash
python -m http.server 8899
# then open http://127.0.0.1:8899
```

## 3. Publish on GitHub Pages

**Step 1 — push this folder to a repository** (it can be the repo root or a subfolder,
all paths inside the site are relative):

```bash
git init
git add .
git commit -m "First Unit Pictures website"
git branch -M main
git remote add origin https://github.com/<USER>/<REPO>.git
git push -u origin main
```

**Step 2 — turn Pages on**

Repository → **Settings** → **Pages** → *Build and deployment*

- **Source:** `Deploy from a branch`
- **Branch:** `main`
- **Folder:** `/ (root)`
- Save.

The site is live in about a minute at
`https://<USER>.github.io/<REPO>/` (project repo) or `https://<USER>.github.io/`
if the repository is named `<USER>.github.io`.

> If your Pages source is set to “GitHub Actions” instead, no workflow is provided here —
> switch to “Deploy from a branch” and you are done. That is the no-build path.

**Step 3 — custom domain `firstunit.pictures`**

The `CNAME` file in this repo already contains `firstunit.pictures`.
On GitHub: Settings → Pages → **Custom domain** → `firstunit.pictures` → Save →
tick **Enforce HTTPS** once the certificate is issued.

At your DNS provider, for an apex domain:

| Type  | Name | Value |
|-------|------|-------|
| A     | `@`  | `185.199.108.153` |
| A     | `@`  | `185.199.109.153` |
| A     | `@`  | `185.199.110.153` |
| A     | `@`  | `185.199.111.153` |
| CNAME | `www`| `<USER>.github.io` |

(AAAA records for IPv6: `2606:50c0:8000::153`, `…:8001::153`, `…:8002::153`, `…:8003::153`.)

If you prefer to serve from a `www.` subdomain only, use a single
`CNAME www → <USER>.github.io` and set the custom domain to `www.firstunit.pictures`.

DNS propagation can take up to 24 hours; the HTTPS certificate is issued automatically
after that and may take another hour.

## 4. Editing content

Almost everything is text inside `index.html`, in the same order it appears on the page:

| Section | What to look for |
|---|---|
| Nav, buttons | `header.nav` |
| Hero headline, intro, brief form placeholder | `section.hero` |
| Scrolling credit strip | `.marquee__track` |
| Statement / orb | `section.statement` |
| Six capability cards | `section#capabilities .bento` |
| Selected work tiles | `section#work .work` |
| Five process steps | `section#process .steps` |
| Numbers | `section.numbers` |
| About the studio | `section#studio` |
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

### Adding a showreel

The tiles currently open an email draft to request a screener, because a static site
has no video to play. When you have a reel:

- Vimeo / YouTube: replace the `<a class="tile">` wrapper with your embed, or have the
  play button open the link in a new tab (`target="_blank" rel="noopener"`).
- Self-hosted MP4: use `<video class="tile__video" src="…" muted loop playsinline>` inside
  the `<figure>` — the figure already crops and rounds it.

## 5. How the interactive parts work

- **Brief form** — no backend and no third-party service. On submit it builds a
  `mailto:` link with the project type and text and opens the visitor's mail client.
  That is deliberate: nothing to break, nothing to get spammed, no data stored.
  To use a form service instead, point the `<form action="…">` at it and remove the
  `submit` handler in `assets/app.js`.
- **Reveal animations** — `IntersectionObserver`; elements start visible if the visitor
  prefers reduced motion, or if JS fails entirely (progressive enhancement).
- **Counters** — animate once when scrolled into view.
- **Scroll progress bar**, sticky nav, mobile menu, card hover spotlight — small vanilla
  JS, no libraries.

## 6. Accessibility & performance notes

- Semantic landmarks, labelled form controls, visible focus rings, skip link.
- `prefers-reduced-motion` disables every animation and hides the film-grain overlay.
- Images use `loading="lazy"` below the fold; the page is a single HTML file plus one
  CSS and one JS request.
- Google Fonts (Schibsted Grotesk + JetBrains Mono) are the only external requests.
  To be fully self-contained, download the woff2 files and swap the `<link>` for
  local `@font-face` rules in `assets/style.css`.

## 7. Browser support

Current Chrome, Edge, Firefox and Safari. Uses `backdrop-filter`, CSS masking,
`clamp()` and `:focus-visible` — all degrade gracefully; nothing depends on them for
the content to be readable.

---

© First Unit Pictures. All rights reserved.
