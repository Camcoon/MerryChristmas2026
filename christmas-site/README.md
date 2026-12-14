# Our Christmas — Gift Website

A warm, responsive Christmas gift page built with plain HTML, CSS, and
JavaScript. There is no build step and nothing to install. It works on phones,
tablets, and desktops, and respects reduced-motion preferences.

> **The only file you need to edit is `js/content.js`.** Every headline, photo
> path, memory, and letter paragraph lives there.

## Preview it on your computer

1. Open a terminal in this folder (`christmas-site/`).
2. Start a server on port 3000:

   ```bash
   python -m http.server 3000
   # macOS / Linux: python3 -m http.server 3000
   # or, with Node.js installed
   npx serve .
   ```

3. Open <http://localhost:3000> in your browser.

A local server is needed because the page uses ES modules, which browsers block
when a file is opened directly from disk.

> **Want a link you can open on your phone, without deploying?** With the server
> still running, install `cloudflared`
> ([Windows: `winget install --id Cloudflare.cloudflared --exact`](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/downloads/))
> and run `cloudflared tunnel --url http://localhost:3000` in a second terminal.
> It prints a temporary `trycloudflare.com` address you can open anywhere. The
> link changes each time and anyone holding it can see the site and its photos.

---

## Update the site in under 2 minutes

Open `js/content.js` in any text editor (Notepad, TextEdit, VS Code). Edit only
the text **inside quotes**, keep the commas and brackets, and save the file.
Refresh the browser to see your changes.

## Adding New Photos

Drop globe photos into any year folder under `christmas-site/assets/images/globes/`
and run this command from the repository root:

```bash
node christmas-site/scripts/sync-globe-images.js
```

It updates `js/globe-images.js` with image dimensions and orientations. The page
automatically selects the 1, 2, 3, 4, 5, 6, or 7+ photo layout and displays
`YYYY Memory #N — caption coming soon` until you add a custom caption in
`christmas-site/js/content.js`. Use its optional `photoFocus` map to adjust an
individual photo's focal point without changing CSS.

### 1. Add a photo

**Easiest — drop it into a year folder.** Copy photos into
`assets/images/globes/2022/` … `assets/images/globes/2026/` (or
`assets/images/hero/` for the main photo), then run:

```bash
node scripts/sync-globe-images.js
```

They appear under that year's globe automatically. Name files
`photo<N>-<YEAR>.<ext>` (for example `photo1-2022.jpg`, `photo2-2022.jpg`) so
they sort in the order you want. Two or more photos in a year enable
tap-to-enlarge. See `assets/images/globes/README.md` for formats and ordering.

**Captions** — add a line per photo under `photoCaptions` in `js/content.js`,
keyed by the exact filename. They're stored separately from the generated
manifest, so re-running the sync script never overwrites them:

```js
photoCaptions: {
  2022: {
    "photo1-2022.jpg": "Our first Christmas Eve together",
    "photo2-2022.jpg": "Midnight on the balcony",
  },
},
```

**Manual — point to a file from `js/content.js`.** This still works and is handy
for one-off images stored directly in `assets/images/`:

1. Copy the photo into `assets/images/`.
2. Rename it with lowercase letters, numbers, and hyphens only — for example
   `paris-2023.jpg` (no spaces).
3. Point to it from `js/content.js`:

   **Hero photo** — set `hero.photo.src`:

   ```js
   photo: {
     src: "assets/images/hero.jpg",
     alt: "The two of us on Christmas morning",
     placeholderLabel: "OUR FAVORITE PHOTO TOGETHER (1200 x 500)",
   },
   ```

   **A year's photos** — add paths to that year's `photos` array:

   ```js
   photos: [
     "assets/images/year-2-trip.jpg",
     "assets/images/year-2-picnic.jpg",
   ],
   ```

4. Save and refresh. Leave `src` as `""` to keep the styled placeholder.

**Photo tips:** JPG, PNG, or WebP all work. Use a wide landscape image for the
hero (around 1200 × 500), and 4:3 photos for years. Keeping each file under about
500 KB makes the page load quickly.

### 2. Add a memory

Find the year you want and add a quoted line to its `memories` array:

```js
{
  id: "year-2",
  label: "2023",
  title: "Favorite Moments",
  memories: [
    "Our first road trip together",
    "That rainy picnic we still laugh about",
  ],
  photos: [],
},
```

Each string becomes a bullet in that year's panel. Add or remove lines freely.
An empty array shows a warm _"Memories for 2023 coming soon…"_ note.

### 3. Edit the Christmas letter

```js
letter: {
  title: "A PERSONAL LETTER FROM ME",
  preview: "A short teaser shown on the letter card...",
  paragraphs: [
    "This is the first paragraph of the full letter.",
    "This is the second paragraph.",
  ],
  signature: "Love always,",
},
```

- `preview` is the short text on the card.
- `paragraphs` is one string per paragraph in the pop-up letter.
- `signature` is the closing line.

### 4. Add music (optional)

Copy songs into `assets/audio/` and run `node scripts/sync-globe-images.js`.
Files play in filename order, so name them `01-…`, `02-…` and so on. MP3 and
M4A work everywhere (including iPad and iPhone); WAV, OGG and FLAC are also
picked up. See `assets/audio/README.md`.

Music is opt-in: the cover offers **Unwrap Gift** (starts the music) and
**Open without music**. Without tracks, the cover says "Open quietly", the
Music pill hides, and no audio file is ever requested.

### 5. Best Moments and the keepsake

Favorite one photo from each year (2022–2026) and the journey card reveals
**Watch Our Best Moments**. It plays the five favorites as a full-screen reel,
then draws a Polaroid keepsake strip of the five photos. **Save Our Keepsake**
shares it on phones/tablets and downloads a PNG elsewhere.

To preview before filling every year, open the site with
`?previewSlideshow=1`, or run `window.previewBestMomentsSlideshow()` in the
browser console. Previews use whatever you've liked, topped up with 2022 photos.

### Quick reference

| What you want to change      | Where in `js/content.js`                      |
| ---------------------------- | --------------------------------------------- |
| Brand name                   | `brand`                                       |
| Cover text and buttons       | `unwrap.*`                                    |
| Music pill labels            | `music.*`                                     |
| Best Moments labels          | `bestMoments.*`                               |
| Headline and intro           | `hero.headline`, `hero.intro`                 |
| Hero photo                   | `hero.photo.src`, `hero.photo.alt`            |
| Timeline heading and summary | `journey.title`, `journey.summaryPlaceholder` |
| Year labels and titles       | `journey.years[].label`, `.title`             |
| Memories and photos per year | `journey.years[].memories`, `.photos`         |
| Photo captions               | `photoCaptions[year][filename]`               |
| Letter card and pop-up       | `letter.*`                                    |
| Footer line                  | `footer`                                      |

> **Golden rule:** edit only the values in `js/content.js`. Leave `index.html`,
> `css/`, and `js/app.js` alone unless you are changing the design itself.

---

## Add a future section (for a developer)

The site keeps content and markup separate on purpose. To add a new section:

1. Add the data to `SITE_CONTENT` in `js/content.js`.
2. Add a mount point in `index.html`, e.g.
   `<section id="favorites" data-favorites></section>`.
3. Add a small render function in `js/app.js` and call it from `init()`.
4. Style it in `css/components.css`, reusing the existing design tokens.

Copy the letter or journey section as a starting point. Never place editable
memories, dates, photo paths, or letter text directly in the HTML.

---

## Deploy free in 3 steps

### Option A — Netlify Drop (fastest)

1. Go to <https://app.netlify.com/drop>.
2. Drag this whole `christmas-site` folder onto the page.
3. Wait a few seconds, then open the URL it gives you. You can rename the site in
   **Site settings**.

### Option B — GitHub Pages

1. Create a free GitHub repository, e.g. `merry-christmas`.
2. Upload the **contents** of this folder (`index.html`, `css/`, `js/`, and
   `assets/`) to the repository root: **Add file → Upload files**, drag them in,
   then **Commit changes**.
3. In the repository, open **Settings → Pages**. Under **Build and deployment**,
   choose **Deploy from a branch**, select **main** and **/(root)**, then
   **Save**. Your link appears at the top after about a minute.

> If the site lives inside a larger repository (as it does here, under
> `christmas-site/`), either deploy from a separate repository containing only
> this folder, or use Netlify Drop.

### Share it as a gift

Turn the live link into a QR code with any free generator, print it on a card,
and test it with your phone camera before printing.

---

## Troubleshooting

- **Blank page** — make sure you opened it through a local server (see above) and
  check the browser console for a typo in `js/content.js` (missing quote or comma).
- **A photo does not appear** — check the exact file name, including capitalisation,
  and confirm the file is inside `assets/images/`.
- **Changes are not showing** — hard-refresh with `Ctrl + Shift + R`
  (`Cmd + Shift + R` on Mac).
- **The letter will not open** — check the console for an error in `js/content.js`.
- **Music will not start** — browsers only allow sound after a tap. Use
  **Unwrap Gift** or the Music pill, and make sure the files are in
  `assets/audio/` and the sync script has been re-run.
- **No "Watch Our Best Moments" button** — each year needs at least one photo,
  and you need a favorite from every year. Preview early with
  `?previewSlideshow=1`.

---

Made with love • Merry Christmas 2026
