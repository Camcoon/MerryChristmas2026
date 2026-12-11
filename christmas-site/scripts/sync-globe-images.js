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

const collator = new Intl.Collator("en", {
  numeric: true,
  sensitivity: "base",
});

/**
 * Lists supported image files in a folder, naturally sorted.
 * Missing folders return an empty list; hidden dotfiles (`.gitkeep` included)
 * and unsupported extensions are skipped.
 */
function listImages(folder) {
  let entries;
  try {
    entries = readdirSync(folder, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }

  return entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => {
      if (name.startsWith(".")) return false;
      return SUPPORTED_EXTENSIONS.has(path.extname(name).toLowerCase());
    })
    .sort((a, b) => collator.compare(a, b));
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

function toPhoto(folder, filename, alt) {
  const relative = path
    .join("assets", "images", folder, filename)
    .split(path.sep)
    .join("/");

  return { src: relative, alt };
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
