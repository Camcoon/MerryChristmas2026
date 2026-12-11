# Merry Christmas 2026 🎄

A personal Christmas gift website — a digital scrapbook and love letter for
Tsy-Ann, celebrating six years together (2020 – 2026).

It's intentionally warm and quiet: warm off-white paper, a faint architectural
grid, muted forest-green ink, and just enough gold and crimson to feel like the
holidays. No frameworks, no build step — just HTML, CSS, and ES modules, so it
can be opened almost anywhere and updated in minutes.

## What's inside

- **Hero** — a bold "Merry Christmas, My Love!" headline, a short intro, and a
  photo frame that falls back to a tidy placeholder until a real photo is added.
- **Our Six Year Journey** — an interactive timeline of Year 1 through Year 6.
  Click a year to reveal that year's memories and photos. Content stays put
  until it's added in the data file.
- **A Personal Letter From Me** — a letter card that opens into a full, readable
  modal (close with the ×, the backdrop, or `Escape`; focus is restored
  afterwards).
- **Content-driven** — every headline, memory, photo path, and letter paragraph
  lives in one file: `christmas-site/js/content.js`. No HTML editing required.
- **Responsive & accessible** — mobile, tablet, and desktop layouts, visible
  keyboard focus, reduced-motion support, and semantic markup.

## Project layout

```text
/
├── christmas-site/          # The actual website
│   ├── index.html
│   ├── assets/images/       # Add your photos here
│   ├── css/
│   │   ├── tokens.css       # Colors, fonts, spacing, grid background
│   │   ├── layout.css       # Header, page shell, footer, breakpoints
│   │   └── components.css   # Hero, timeline, letter card, modal
│   └── js/
│       ├── content.js       # ← All editable text, memories, and photos
│       └── app.js           # Renders the content and handles interactivity
├── docs/
│   ├── AgentInstructions/   # Build plan and design spec
│   └── wireframes/          # Layout reference
└── README.md
```

## Start the app manually

There's nothing to install — no virtual environment, `pip install`,
`requirements.txt`, `.env`, or database. The site is plain HTML, CSS, and ES
modules, so you only need a local web server.

> ES modules don't load from `file://`, so don't double-click `index.html`.
> Serve the folder over HTTP instead.

The whole app is `christmas-site/`: `index.html`, `css/`, and `js/` (including
`js/content.js`). Start the server from the folder that contains `index.html`.

**1. Open a terminal in the project root** (`Christmas/`).

**2. Move into the site folder and start a server on port 3000.**

Windows:

```powershell
cd christmas-site
python -m http.server 3000
```

macOS / Linux:

```bash
cd christmas-site
python3 -m http.server 3000
```

If Python isn't installed, this does the same thing with Node.js:

```bash
npx serve christmas-site
```

**3. Open the app** at [http://localhost:3000](http://localhost:3000).

Leave the terminal open while you use the site. **Stop the server** with
`Ctrl+C`. If port 3000 is already taken, use another port and open that one
instead, e.g. `python -m http.server 8000` → <http://localhost:8000>.

## Make it yours

Open `christmas-site/js/content.js` — it is the single source of truth for the
site.

**Add a photo**

1. Drop the image into `christmas-site/assets/images/` (e.g. `hero.jpg`).
2. Set the path in `content.js`:
   ```js
   photo: {
     src: "assets/images/hero.jpg",
     alt: "Our favorite photo together",
   }
   ```
3. Leave `src` empty to keep the placeholder.

**Add a memory or photo to a year**

```js
{
  id: "year-1",
  label: "Year 1 • 2020",
  title: "How It Started",
  memories: [
    "The night we met at that little café.",
    "Our first walk in the snow.",
  ],
  photos: ["assets/images/2020-first-date.jpg"],
}
```

**Write the letter**

Update `letter.preview`, then replace `letter.paragraphs` with the real thing —
one string per paragraph — and finish with `letter.signature`.

## Deploy

The site is fully static, so any free static host will do:

- **Netlify Drop** — drag the `christmas-site` folder onto
  [app.netlify.com/drop](https://app.netlify.com/drop) and share the link.
- **GitHub Pages** — publish the `christmas-site` folder (for example with a
  small workflow or by serving from a `gh-pages` branch).

A printed QR code pointing at the link makes a nice finishing touch for the
gift.

## Status

Work in progress — the design system and page shell are done, with the hero,
timeline, and letter experiences being filled in. New photos, memories, and
sections can be added at any time by editing `content.js`.
