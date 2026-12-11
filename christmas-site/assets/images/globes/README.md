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

`.jpg`, `.jpeg`, `.png`, `.webp`, and `.avif` (upper or lower case). Anything
else — including `.gitkeep` and files that start with a dot — is ignored.

## Ordering

Files are sorted naturally, so a number prefix controls the order they appear in:

```
01-christmas-eve.jpg
02-new-years-eve.jpg
10-ski-trip.jpg
```

Hyphens and underscores become spaces in the photo's alt text, so
`01-christmas-eve.jpg` is announced as "2022 — Christmas Eve".

## Sync

After adding, renaming, or deleting photos, regenerate the manifest from the
repository root:

```bash
node christmas-site/scripts/sync-globe-images.js
```

That rewrites `christmas-site/js/globe-images.js` (`window.GLOBE_IMAGES` and
`window.HERO_IMAGES`). Refresh the page to see the change. Empty folders show a
friendly placeholder instead of a broken image.

The first image in `hero/` (sorted the same way) fills the hero photo frame.

## Tips

- Keep files under about 500 KB so the page stays quick.
- Use landscape photos; the gallery crops them with `object-fit: cover`.
- Two or more photos in a year enable the tap/click-to-enlarge lightbox.
