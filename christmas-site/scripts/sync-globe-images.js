#!/usr/bin/env node
/**
 * Builds js/globe-images.js from the photos in assets/images/.
 *
 * Zero dependencies — Node's built-in `fs` and `path` only.
 *
 * Usage (from the repository root, or anywhere):
 *   node christmas-site/scripts/sync-globe-images.js
 *
 * Reads:   assets/images/globes/{2022,2023,2024,2025,2026}/*.{jpg,jpeg,png,webp,avif}
 *          assets/images/hero/*.{jpg,jpeg,png,webp,avif}
 * Writes:  js/globe-images.js  →  window.GLOBE_IMAGES, window.HERO_IMAGES
 *
 * Captions are NOT written here — add them to `photoCaptions` in js/content.js,
 * keyed by the exact filename, so re-running this script never overwrites them.
 */

import { mkdirSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const IMAGES_DIR = path.join(SITE_ROOT, "assets", "images");
const GLOBES_DIR = path.join(IMAGES_DIR, "globes");
const HERO_DIR = path.join(IMAGES_DIR, "hero");
const OUTPUT_FILE = path.join(SITE_ROOT, "js", "globe-images.js");

const GLOBE_YEARS = ["2022", "2023", "2024", "2025", "2026"];
const SUPPORTED_EXTENSIONS = new Set([
  ".jpg",
  ".jpeg",
  ".png",
  ".webp",
  ".avif",
]);
// Browsers cannot reliably decode HEIC/HEIF, so they are skipped and reported.
const NEEDS_CONVERSION_EXTENSIONS = new Set([".heic", ".heif"]);

/** Natural numeric sort: photo1 < photo2 < photo9 < photo10. */
function byNaturalOrder(a, b) {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
}

/** Lists visible files in a folder. Missing folders return an empty list. */
function listFiles(folder) {
  try {
    return readdirSync(folder, { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
      .filter((name) => !name.startsWith("."));
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

/**
 * Lists supported image files in a folder, naturally sorted.
 * Extensions are compared case-insensitively (`.JPG` counts as `.jpg`);
 * hidden dotfiles (`.gitkeep` included) and unsupported types are skipped.
 */
function listImages(folder) {
  return listFiles(folder)
    .filter((name) =>
      SUPPORTED_EXTENSIONS.has(path.extname(name).toLowerCase()),
    )
    .sort(byNaturalOrder);
}

/** Lists HEIC/HEIF files, which need converting before a browser can show them. */
function listNeedsConversion(folder) {
  return listFiles(folder).filter((name) =>
    NEEDS_CONVERSION_EXTENSIONS.has(path.extname(name).toLowerCase()),
  );
}

/** `01-christmas-eve.jpg` → `Christmas Eve` */
function titleFromFilename(filename) {
  const base = path.basename(filename, path.extname(filename));
  const words = base
    .replace(/^\d+[\s._-]*/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!words) return "";
  return words.replace(/(^|\s)\S/g, (word) => word.toUpperCase());
}

/** Encodes each path segment so spaces, `#`, `?` and accents work in URLs. */
function toUrlPath(segments) {
  return segments.map((segment) => encodeURIComponent(segment)).join("/");
}

function toPhoto(folder, filename, alt) {
  return {
    // Raw name on disk — used by js/content.js `photoCaptions` lookups.
    filename,
    // URL-safe src, e.g. `My photo #1.jpg` → `My%20photo%20%231.jpg`.
    src: toUrlPath(["assets", "images", ...folder.split("/"), filename]),
    alt,
  };
}

function collectGlobePhotos(year) {
  return listImages(path.join(GLOBES_DIR, year)).map((filename) => {
    const title = titleFromFilename(filename);
    return toPhoto(`globes/${year}`, filename, `${year} — ${title || "Photo"}`);
  });
}

function collectHeroPhotos() {
  return listImages(HERO_DIR).map((filename) => {
    const title = titleFromFilename(filename);
    return toPhoto(
      "hero",
      filename,
      title
        ? `${title} — our favorite Christmas memory`
        : "Our favorite Christmas memory",
    );
  });
}

const globes = Object.fromEntries(
  GLOBE_YEARS.map((year) => [year, collectGlobePhotos(year)]),
);
const hero = collectHeroPhotos();

const contents = `/**
 * AUTO-GENERATED FILE — do not edit by hand.
 *
 * Built by scripts/sync-globe-images.js from the photos inside
 * assets/images/globes/<year>/ and assets/images/hero/.
 *
 * Add or remove photos, then run:
 *   node christmas-site/scripts/sync-globe-images.js
 */

/* eslint-disable */
window.GLOBE_IMAGES = ${JSON.stringify(globes, null, 2)};

window.HERO_IMAGES = ${JSON.stringify(hero, null, 2)};
`;

mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
writeFileSync(OUTPUT_FILE, contents, "utf8");

const total = Object.values(globes).flat().length + hero.length;
const perYear = GLOBE_YEARS.map(
  (year) => `${year}: ${globes[year].length}`,
).join("  |  ");

console.log(
  `[globe-images] synced ${total} image${total === 1 ? "" : "s"} -> ${path.relative(
    process.cwd(),
    OUTPUT_FILE,
  )}`,
);
console.log(`[globe-images] ${perYear}  |  hero: ${hero.length}`);

const needsConversion = [
  ...GLOBE_YEARS.flatMap((year) =>
    listNeedsConversion(path.join(GLOBES_DIR, year)).map(
      (filename) => `assets/images/globes/${year}/${filename}`,
    ),
  ),
  ...listNeedsConversion(HERO_DIR).map(
    (filename) => `assets/images/hero/${filename}`,
  ),
];

if (needsConversion.length > 0) {
  console.warn(
    `[globe-images] warning: skipped ${needsConversion.length} HEIC/HEIF file(s) — convert them to .jpg or .png:`,
  );
  needsConversion.forEach((file) => console.warn(`  - ${file}`));
}
