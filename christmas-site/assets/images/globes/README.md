# Globe photos (2022 – 2026)

Each year has its own folder. Drop photos straight into the matching folder and
they appear under that year's globe automatically.

```
assets/images/
├── globes/
│   ├── 2022/
│   ├── 2023/
│   ├── 2024/
│   ├── 2025/
│   └── 2026/
└── hero/          ← main hero photo
```

## Supported formats

`.jpg`, `.jpeg`, `.png`, `.webp`, and `.avif` — upper or lower case, so `.JPG`
and `.PNG` work too. Anything else — including `.gitkeep` and files that start
with a dot — is ignored.

> **HEIC / HEIF:** phones often save photos as `.heic`, which browsers cannot
> reliably display. Convert those to `.jpg` first (Photos, Preview, or any
> converter). The sync script lists any skipped `.heic`/`.heif` files so they
> don't go missing silently.

## Naming & ordering

The official filename format is `photo<N>-<YEAR>.<ext>`:

```
photo1-2022.jpg
photo2-2022.jpg
photo3-2022.jpg
photo10-2022.jpg
```

- `<N>` is the display position, starting at 1, so `photo1-<YEAR>` always
  appears first.
- `<YEAR>` matches the folder the photo lives in.
- `<ext>` is the lowercase image extension (`.jpg`, `.jpeg`, `.png`, `.webp`,
  `.avif`).

Files are sorted with natural numeric ordering, so `photo10-2022.jpg` sorts
after `photo9-2022.jpg` — never after `photo1-2022.jpg`. Spaces and special
characters in filenames still work because the sync script URL-encodes them.

A year with exactly five photos automatically uses an asymmetric 5-tile
collage on tablets and desktops; phones keep a comfortable single column.

## Captions

Captions live in `js/content.js` under `photoCaptions`, keyed by the exact
filename, so re-running the sync script never overwrites them:

```js
photoCaptions: {
  2022: {
    "photo1-2022.jpg": "Our first Christmas Eve together",
    "photo2-2022.jpg": "Midnight on the balcony",
  },
},
```

Matching is case-insensitive. A photo with no caption (or a blank one) falls
back to `YYYY Memory #N — caption coming soon`, using the year and its 1-based
position, so new years are never uncaptioned. Edit the line to replace the
placeholder.

## Adding New Photos

After adding, renaming, or deleting photos in any year folder, regenerate the
manifest from the repository root:

```bash
node christmas-site/scripts/sync-globe-images.js
```

That refreshes `christmas-site/js/globe-images.js` (`window.GLOBE_IMAGES` and
`window.HERO_IMAGES`) with dimensions and orientations when the image header is
supported. The gallery automatically chooses its 1, 2, 3, 4, 5, 6, or 7+ photo
layout. Photos without custom captions show `YYYY Memory #N — caption coming
soon` until captions are added to `christmas-site/js/content.js`; its optional
`photoFocus` map can adjust an individual image's focal point without CSS
changes. Refresh the page to see the update. Empty folders show a friendly
placeholder instead of a broken image.

The first image in `hero/` (sorted the same way) fills the hero photo frame.

## Tips

- Keep files under about 500 KB so the page stays quick.
- Portrait and landscape photos both work; desktop frames use a balanced crop
  with an upper-center bias. The lightbox always shows the complete image.
- Two or more photos in a year enable the tap/click-to-enlarge lightbox.
