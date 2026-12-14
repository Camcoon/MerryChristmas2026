#!/usr/bin/env node
/**
 * Builds js/globe-images.js from the photos in assets/images/ and the music in
 * assets/audio/.
 *
 * Zero dependencies — Node's built-in `fs` and `path` only.
 *
 * Usage (from the repository root, or anywhere):
 *   node christmas-site/scripts/sync-globe-images.js
 *
 * Reads:   assets/images/globes/{2022,2023,2024,2025,2026}/*.{jpg,jpeg,png,webp,avif}
 *          assets/images/hero/*.{jpg,jpeg,png,webp,avif}
 *          assets/audio/*.{mp3,m4a,ogg,wav,flac}
 * Writes:  js/globe-images.js  →  window.GLOBE_IMAGES, window.HERO_IMAGES,
 *                                window.SITE_AUDIO
 *
 * Captions are NOT written here — add them to `photoCaptions` in js/content.js,
 * keyed by the exact filename, so re-running this script never overwrites them.
 * The generated `alt` is only the same "YYYY Memory #N — caption coming soon"
 * placeholder the app uses until a real caption exists.
 */

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SITE_ROOT = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);
const IMAGES_DIR = path.join(SITE_ROOT, "assets", "images");
const GLOBES_DIR = path.join(IMAGES_DIR, "globes");
const HERO_DIR = path.join(IMAGES_DIR, "hero");
const AUDIO_DIR = path.join(SITE_ROOT, "assets", "audio");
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

// MP3 and M4A (AAC) are the safest pair for iPadOS/iOS Safari. Ogg and WAV
// work in most browsers; FLAC is listed so it is reported rather than missed.
const AUDIO_EXTENSIONS = new Set([".mp3", ".m4a", ".ogg", ".wav", ".flac"]);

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

/** Lists supported audio files in assets/audio/, naturally sorted. */
function listAudio(folder) {
  return listFiles(folder)
    .filter((name) => AUDIO_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .sort(byNaturalOrder);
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

function imageOrientation(width, height) {
  if (!width || !height) return null;
  if (width === height) return "square";
  return width > height ? "landscape" : "portrait";
}

/** Reads dimensions from common image headers without decoding image pixels. */
function readImageDimensions(filePath) {
  const buffer = readFileSync(filePath);
  const extension = path.extname(filePath).toLowerCase();
  let dimensions = null;

  if (
    extension === ".png" &&
    buffer.length >= 24 &&
    buffer.toString("hex", 0, 8) === "89504e470d0a1a0a"
  ) {
    dimensions = {
      width: buffer.readUInt32BE(16),
      height: buffer.readUInt32BE(20),
    };
  } else if (extension === ".jpg" || extension === ".jpeg") {
    let offset = 2;
    const startOfFrame = new Set([
      0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd,
      0xce, 0xcf,
    ]);

    while (offset + 4 < buffer.length) {
      if (buffer[offset] !== 0xff) {
        offset += 1;
        continue;
      }

      while (buffer[offset] === 0xff) offset += 1;
      const marker = buffer[offset];
      offset += 1;
      if (marker === 0xd9 || marker === 0xda) break;
      if ([0x01, 0xd0, 0xd1, 0xd2, 0xd3, 0xd4, 0xd5, 0xd6, 0xd7].includes(marker)) {
        continue;
      }

      const segmentLength = buffer.readUInt16BE(offset);
      if (segmentLength < 2 || offset + segmentLength > buffer.length) break;
      if (startOfFrame.has(marker) && segmentLength >= 7) {
        dimensions = {
          height: buffer.readUInt16BE(offset + 3),
          width: buffer.readUInt16BE(offset + 5),
        };
        break;
      }
      offset += segmentLength;
    }
  } else if (
    extension === ".webp" &&
    buffer.length >= 30 &&
    buffer.toString("ascii", 0, 4) === "RIFF" &&
    buffer.toString("ascii", 8, 12) === "WEBP"
  ) {
    const chunk = buffer.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
      dimensions = {
        width: 1 + buffer.readUIntLE(24, 3),
        height: 1 + buffer.readUIntLE(27, 3),
      };
    } else if (chunk === "VP8L" && buffer[20] === 0x2f) {
      dimensions = {
        width: 1 + ((buffer[22] & 0x3f) << 8) + buffer[21],
        height:
          1 +
          ((buffer[24] & 0x0f) << 10) +
          (buffer[23] << 2) +
          ((buffer[22] & 0xc0) >> 6),
      };
    } else if (
      chunk === "VP8 " &&
      buffer[23] === 0x9d &&
      buffer[24] === 0x01 &&
      buffer[25] === 0x2a
    ) {
      dimensions = {
        width: buffer.readUInt16LE(26) & 0x3fff,
        height: buffer.readUInt16LE(28) & 0x3fff,
      };
    }
  }

  if (!dimensions?.width || !dimensions?.height) {
    return { width: null, height: null, orientation: null };
  }

  return {
    ...dimensions,
    orientation: imageOrientation(dimensions.width, dimensions.height),
  };
}

function toPhoto(folder, filename, alt, dimensions) {
  return {
    // Raw name on disk — used by js/content.js `photoCaptions` lookups.
    filename,
    // URL-safe src, e.g. `My photo #1.jpg` → `My%20photo%20%231.jpg`.
    src: toUrlPath(["assets", "images", ...folder.split("/"), filename]),
    alt,
    width: dimensions.width,
    height: dimensions.height,
    orientation: dimensions.orientation,
  };
}

function collectGlobePhotos(year) {
  const folder = path.join(GLOBES_DIR, year);
  return listImages(folder).map((filename, index) =>
    toPhoto(
      `globes/${year}`,
      filename,
      // Mirrors the runtime fallback in js/app.js. Real captions still live
      // only in js/content.js `photoCaptions`, keyed by filename.
      `${year} Memory #${index + 1} — caption coming soon`,
      readImageDimensions(path.join(folder, filename)),
    ),
  );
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
      readImageDimensions(path.join(HERO_DIR, filename)),
    );
  });
}

/** One entry per audio file; `src` is URL-safe and relative to index.html. */
function collectAudioTracks() {
  return listAudio(AUDIO_DIR).map((filename) => ({
    filename,
    src: toUrlPath(["assets", "audio", filename]),
    title: titleFromFilename(filename) || filename,
  }));
}

const globes = Object.fromEntries(
  GLOBE_YEARS.map((year) => [year, collectGlobePhotos(year)]),
);
const hero = collectHeroPhotos();
const audio = collectAudioTracks();

const contents = `/**
 * AUTO-GENERATED FILE — do not edit by hand.
 *
 * Built by scripts/sync-globe-images.js from the photos inside
 * assets/images/globes/<year>/, assets/images/hero/ and the music in
 * assets/audio/.
 *
 * Add or remove media, then run:
 *   node christmas-site/scripts/sync-globe-images.js
 */

/* eslint-disable */
window.GLOBE_IMAGES = ${JSON.stringify(globes, null, 2)};

window.HERO_IMAGES = ${JSON.stringify(hero, null, 2)};

window.SITE_AUDIO = ${JSON.stringify(audio, null, 2)};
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
console.log(
  `[globe-images] audio: ${audio.length} track${audio.length === 1 ? "" : "s"}${
    audio.length > 0
      ? `  |  ${audio.map((track) => track.filename).join(", ")}`
      : "  |  assets/audio/ is empty — the Music pill stays hidden"
  }`,
);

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
