import { SITE_CONTENT } from "./content.js";

/* -------------------------------------------------------------------------- */
/*  Inline icons                                                              */
/* -------------------------------------------------------------------------- */

const SPARKLE_ICON = `
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path
      d="M12 2.25c.45 3.7 1.8 5.05 5.5 5.5-3.7.45-5.05 1.8-5.5 5.5-.45-3.7-1.8-5.05-5.5-5.5 3.7-.45 5.05-1.8 5.5-5.5Z"
      fill="currentColor"
    />
    <path
      d="M18.4 13.6c.28 2.3 1.12 3.14 3.42 3.42-2.3.28-3.14 1.12-3.42 3.42-.28-2.3-1.12-3.14-3.42-3.42 2.3-.28 3.14-1.12 3.42-3.42Z"
      fill="currentColor"
      opacity=".65"
    />
  </svg>`;

const LETTER_ICON = `
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m4 6.75 8 5.75 8-5.75" />
    <path
      d="M12 16.1c-1.55-.9-2.5-1.95-2.5-3.1a1.65 1.65 0 0 1 2.5-1.45 1.65 1.65 0 0 1 2.5 1.45c0 1.15-.95 2.2-2.5 3.1Z"
      fill="var(--color-gold)"
      stroke="none"
    />
  </svg>`;

const CAMERA_ICON = `
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.4"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M4 8.75A1.75 1.75 0 0 1 5.75 7h1.4l1-1.45A1.75 1.75 0 0 1 9.6 4.8h4.8a1.75 1.75 0 0 1 1.45.75l1 1.45h1.4A1.75 1.75 0 0 1 20 8.75v7.5A1.75 1.75 0 0 1 18.25 18H5.75A1.75 1.75 0 0 1 4 16.25z" />
    <circle cx="12" cy="12.25" r="3.1" />
  </svg>`;

const HOLLY_ICON = `
  <svg viewBox="0 0 28 28" aria-hidden="true" focusable="false">
    <path d="M14 15c-4.2-1-6.7-3.8-7.7-8.2 4.3.3 7.2 2.2 8.8 5.7 1.2-4.2 3.8-7.1 7.9-8.5-.1 4.7-2 7.7-5.8 9.4 3.2.7 5.8 2.7 7.7 6-4.6 1-8.2-.3-10.8-3.9-1.7 3.4-4.7 5.4-9.1 5.9.2-3.8 2.2-6.6 6-8.1Z" fill="currentColor"/>
    <circle cx="14.2" cy="12.8" r="2.3" fill="var(--color-crimson)"/>
  </svg>`;

const PINE_ICON = `
  <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <path d="M24 43V10M24 18l-8-7M24 24l-11-5M24 30l-12-4M24 36l-9-3M24 18l8-7M24 24l11-5M24 30l12-4M24 36l9-3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
  </svg>`;

const WAX_SEAL_ICON = `
  <svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">
    <path d="M32 9c5 0 8-3 12 0 5 3 2 8 6 12 4 4 9 3 9 8 0 5-5 7-7 12-2 5 1 9-4 11-5 2-8-2-12-1-5 1-8 5-13 2-4-3-1-8-4-12-3-5-8-5-8-10 0-5 6-7 8-11 2-5-1-9 4-11 4-2 7 2 9 0Z" fill="var(--color-crimson)" stroke="var(--color-crimson-dark)" stroke-width="2"/>
    <path d="M32 42c-7-4-11-9-11-14 0-4 5-7 11-2 6-5 11-2 11 2 0 5-4 10-11 14Z" fill="none" stroke="var(--color-gold)" stroke-width="2.4" stroke-linejoin="round"/>
  </svg>`;

const HEART_PATH =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

const HEART_ICON = `
  <svg class="favorite-heart" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
    <path d="${HEART_PATH}" />
  </svg>`;

/* -------------------------------------------------------------------------- */
/*  Header                                                                    */
/* -------------------------------------------------------------------------- */

function renderHeader() {
  const header = document.querySelector("[data-site-header]");
  if (!header) return;

  header.innerHTML = `
    <div class="site-header__inner">
      <a class="brand" href="#home" aria-label="${SITE_CONTENT.brand} — home">
        <span class="brand__icon" aria-hidden="true">${HOLLY_ICON}</span>
        <span class="brand__text">${SITE_CONTENT.brand}</span>
      </a>

      <nav class="site-nav" aria-label="Primary">
        <a class="site-nav__link" href="#home">Home</a>
        <span class="site-nav__dot" aria-hidden="true">•</span>
        <a class="site-nav__link" href="#journey">Our Journey</a>
        <button class="snow-toggle" type="button" aria-label="Turn snow off" aria-pressed="true" data-snow-toggle>
          <span class="snow-toggle__dot" aria-hidden="true"></span>
          <span data-snow-label>Snow: On</span>
        </button>
      </nav>
    </div>`;
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

function photoPlaceholderMarkup(photo) {
  return `
    <div class="photo-placeholder" role="img" aria-label="${photo.placeholderLabel}">
      <svg
        class="photo-placeholder__diagonals"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <line x1="0" y1="0" x2="100" y2="100" vector-effect="non-scaling-stroke" />
        <line x1="100" y1="0" x2="0" y2="100" vector-effect="non-scaling-stroke" />
      </svg>
      <div class="photo-placeholder__content">
        ${CAMERA_ICON}
        <span class="photo-placeholder__label">${photo.placeholderLabel}</span>
      </div>
    </div>`;
}

/**
 * Renders the wireframe placeholder immediately, then swaps in the real photo
 * only once it has loaded successfully. Empty or broken paths keep the
 * placeholder visible.
 */
function renderHeroPhoto(photo) {
  const mount = document.querySelector("[data-hero-photo]");
  if (!mount) return;

  mount.innerHTML = photoPlaceholderMarkup(photo);
  mount.dataset.photoState = "placeholder";

  const [heroPhoto] = normalisePhotos(window.HERO_IMAGES);
  const src = heroPhoto?.src ?? photo.src;
  const alt = heroPhoto?.alt ?? photo.alt;

  if (!src) return;

  const img = new Image();
  img.className = "hero__photo-img";
  img.alt = alt ?? "";
  img.decoding = "async";

  img.addEventListener("load", () => {
    mount.replaceChildren(img);
    mount.dataset.photoState = "loaded";
  });

  img.addEventListener("error", () => {
    mount.dataset.photoState = "placeholder";
  });

  mount.dataset.photoState = "loading";
  img.src = src;
}

function renderHero() {
  const hero = document.querySelector("[data-hero]");
  if (!hero) return;

  const { headline, intro, photo } = SITE_CONTENT.hero;

  hero.innerHTML = `
    <div class="hero__content">
      <h1 class="hero__headline" id="hero-headline">${headline}</h1>
      <p class="hero__intro">${intro}</p>
      <div class="hero__actions">
        <a class="button" href="#journey">
          Explore Our Journey
          <span class="button__icon" aria-hidden="true">↓</span>
        </a>
        <a
          class="button"
          href="#letter"
          data-open-letter
          aria-haspopup="dialog"
          aria-controls="letter-modal"
        >Open Christmas Letter</a>
      </div>
    </div>

    <div class="hero__media">
      <figure class="hero__polaroid">
        <span class="hero__corner hero__corner--top" aria-hidden="true">✦</span>
        <span class="hero__corner hero__corner--bottom" aria-hidden="true">❋</span>
        <div class="hero__photo" data-hero-photo></div>
        <figcaption>Our favorite Christmas memory</figcaption>
      </figure>
    </div>`;

  renderHeroPhoto(photo);
}

/* -------------------------------------------------------------------------- */
/*  Journey timeline                                                          */
/* -------------------------------------------------------------------------- */

const JOURNEY_STATE = {
  activeYearId: null,
  fullView: false,
};

function yearShortLabel(year) {
  return year.label.split("•").pop().trim();
}

/* -------------------------------------------------------------------------- */
/*  Globe photo manifest & lightbox                                           */
/* -------------------------------------------------------------------------- */

/** Keeps only well-formed `{ src, alt, filename }` entries from a manifest. */
function normalisePhotos(value, yearKey) {
  if (!Array.isArray(value)) return [];

  return value
    .filter((photo) => photo && typeof photo.src === "string" && photo.src)
    .map((photo) => {
      const filename = photo.filename || photoFilename(photo.src);
      const caption = captionFor(yearKey, filename);

      return {
        src: photo.src,
        filename,
        caption,
        alt: caption || (typeof photo.alt === "string" ? photo.alt : ""),
      };
    });
}

/** The on-disk filename for a (possibly URL-encoded) src. */
function photoFilename(src) {
  const pathOnly = String(src).split(/[?#]/)[0];
  const name = pathOnly.split("/").pop() ?? "";

  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
}

/** Custom caption from content.js `photoCaptions`, matched case-insensitively. */
function captionFor(yearKey, filename) {
  if (!yearKey || !filename) return "";

  const captions = SITE_CONTENT.photoCaptions?.[yearKey];
  if (!captions || typeof captions !== "object") return "";

  const needle = filename.toLowerCase();
  const match = Object.keys(captions).find(
    (key) => key.toLowerCase() === needle,
  );
  const caption = match ? captions[match] : "";

  return typeof caption === "string" ? caption.trim() : "";
}

/** The key window.GLOBE_IMAGES uses for a timeline year. */
function globeYearKey(year) {
  return year.globeYear ?? yearShortLabel(year);
}

/** Manifest photos for a year, falling back to content.js `photos`. */
function yearPhotos(year) {
  const key = globeYearKey(year);
  const manifest = normalisePhotos(window.GLOBE_IMAGES?.[key], key);
  if (manifest.length > 0) return manifest;

  return normalisePhotos(
    (year.photos ?? []).map((src) => ({ src, alt: `${year.title} photo` })),
    key,
  );
}

function escapeAttribute(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function escapeText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/* -------------------------------------------------------------------------- */
/*  Per-year favorites                                                        */
/* -------------------------------------------------------------------------- */

const FAVORITES_STORAGE_KEY = "christmas:favorites-by-year:v1";

/**
 * The separate favorites slideshow is intentionally not wired up yet: not every
 * year has photos. Flip this to `true` once 2022–2026 are all populated and the
 * slideshow exists; `openFavoritesSlideshow()` is the single entry point.
 */
const FAVORITES_SLIDESHOW_ENABLED = false;

const FAVORITE_YEAR_KEYS = SITE_CONTENT.journey.years.map(globeYearKey);

let favoritesByYear = readFavoritesFromStorage();

/** Kept up to date by setupPhotoLightbox so both views never drift apart. */
let updatePhotoLightboxFavorite = null;

/** Manifest photos for a year key, mirroring what the galleries render. */
function photosForYearKey(yearKey) {
  const year = SITE_CONTENT.journey.years.find(
    (entry) => globeYearKey(entry) === yearKey,
  );
  return year ? yearPhotos(year) : [];
}

/** Reads and validates saved picks, silently dropping photos that vanished. */
function readFavoritesFromStorage() {
  const clean = {};

  let parsed = null;
  try {
    parsed = JSON.parse(localStorage.getItem(FAVORITES_STORAGE_KEY) ?? "null");
  } catch {
    return clean;
  }

  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return clean;
  }

  FAVORITE_YEAR_KEYS.forEach((yearKey) => {
    const entry = parsed[yearKey];
    if (!entry || typeof entry !== "object") return;

    const photos = photosForYearKey(yearKey);
    const match = photos.find(
      (photo) =>
        photo.src === entry.src ||
        (typeof entry.filename === "string" &&
          photo.filename === entry.filename),
    );
    if (!match) return;

    clean[yearKey] = {
      year: yearKey,
      src: match.src,
      filename: match.filename,
      caption: match.caption || "",
      alt: match.alt || "",
    };
  });

  return clean;
}

function writeFavoritesToStorage() {
  try {
    localStorage.setItem(
      FAVORITES_STORAGE_KEY,
      JSON.stringify(favoritesByYear),
    );
  } catch {
    // Storage can be unavailable (private mode, quota); the UI still works.
  }
}

function favoriteForYear(yearKey) {
  return favoritesByYear[yearKey] ?? null;
}

function isPhotoFavorite(yearKey, photo) {
  if (!photo) return false;
  return favoriteForYear(yearKey)?.src === photo.src;
}

function getFavoritesByYear() {
  return Object.fromEntries(
    Object.entries(favoritesByYear).map(([year, entry]) => [
      year,
      { ...entry },
    ]),
  );
}

/** 2022 → 2026 order, only years that currently have a favorite. */
function getLikedPhotosInOrder() {
  return FAVORITE_YEAR_KEYS.map((yearKey) =>
    favoritesByYear[yearKey] ? { ...favoritesByYear[yearKey] } : null,
  ).filter(Boolean);
}

function getFavoritesProgress() {
  return {
    completedCount: getLikedPhotosInOrder().length,
    totalYears: FAVORITE_YEAR_KEYS.length,
  };
}

function areAllYearsLiked() {
  return getFavoritesProgress().completedCount === FAVORITE_YEAR_KEYS.length;
}

/** Built later; this is the only place the slideshow will be opened from. */
function openFavoritesSlideshow(orderedFavorites) {
  if (!FAVORITES_SLIDESHOW_ENABLED) return;
  // TODO(favorites-slideshow): render a lightbox-style slideshow from
  // `orderedFavorites` once every year has photos and the feature ships.
  void orderedFavorites;
}

function emitFavoritesUpdated() {
  const orderedFavorites = getLikedPhotosInOrder();
  const { completedCount, totalYears } = getFavoritesProgress();

  document.dispatchEvent(
    new CustomEvent("christmas:favorites-updated", {
      detail: {
        favoritesByYear: getFavoritesByYear(),
        orderedFavorites,
        completedCount,
        totalYears,
      },
    }),
  );

  if (FAVORITES_SLIDESHOW_ENABLED && completedCount === totalYears) {
    openFavoritesSlideshow(orderedFavorites);
  }
}

function setLikeButtonState(button, liked, subject) {
  button.setAttribute("aria-pressed", String(liked));
  button.setAttribute(
    "aria-label",
    `${liked ? "Remove" : "Add"} ${subject} ${liked ? "from" : "to"} favorites`,
  );
  button.classList.toggle("is-liked", liked);
}

/** Repaints every like control, globe badge, progress readout and the lightbox. */
function paintFavoritesUI() {
  document.querySelectorAll("[data-like-photo]").forEach((button) => {
    const yearKey = button.dataset.likeYear;
    const liked = favoriteForYear(yearKey)?.src === button.dataset.likeSrc;

    setLikeButtonState(
      button,
      liked,
      `${yearKey} photo ${button.dataset.likeIndex}`,
    );
    button
      .closest(".year-gallery__frame")
      ?.classList.toggle("is-liked", liked);
  });

  document.querySelectorAll("[data-year-favorite]").forEach((badge) => {
    const liked = Boolean(favoriteForYear(badge.dataset.yearFavorite));
    badge
      .closest(".timeline__pill")
      ?.classList.toggle("has-favorite", liked);
  });

  const progressText = document.querySelector(
    "[data-favorites-progress-text]",
  );
  if (progressText) {
    const { completedCount, totalYears } = getFavoritesProgress();
    progressText.textContent = `${completedCount} / ${totalYears} favorites chosen`;
  }

  updatePhotoLightboxFavorite?.();
}

/**
 * One favorite per year: liking a second photo replaces the first, and
 * clicking the current favorite clears the year.
 */
function toggleFavorite(yearKey, photo, sourceButton) {
  if (!yearKey || !photo) return;

  const wasFavorite = isPhotoFavorite(yearKey, photo);

  if (wasFavorite) {
    delete favoritesByYear[yearKey];
  } else {
    favoritesByYear[yearKey] = {
      year: yearKey,
      src: photo.src,
      filename: photo.filename || photoFilename(photo.src),
      caption: photo.caption || "",
      alt: photo.alt || "",
    };
  }

  writeFavoritesToStorage();
  paintFavoritesUI();

  if (!wasFavorite) celebrateFavorite(sourceButton);
  emitFavoritesUpdated();
}

// Small public surface for the future favorites slideshow.
window.ChristmasFavorites = {
  storageKey: FAVORITES_STORAGE_KEY,
  slideshowEnabled: FAVORITES_SLIDESHOW_ENABLED,
  getFavoritesByYear,
  getLikedPhotosInOrder,
  getProgress: getFavoritesProgress,
  areAllYearsLiked,
  openFavoritesSlideshow,
};

function yearGalleryMarkup(year) {
  const label = yearShortLabel(year);
  const yearKey = globeYearKey(year);
  const photos = yearPhotos(year);

  if (photos.length === 0) {
    return `
      <div class="year-gallery-empty">
        <p class="year-gallery-empty__title">No photos for ${label} yet</p>
        <p class="year-gallery-empty__hint">
          Drop images into <code>assets/images/globes/${label}/</code>, then run
          <code>node christmas-site/scripts/sync-globe-images.js</code>.
        </p>
      </div>`;
  }

  const canEnlarge = photos.length > 1;

  return `
    <div
      class="year-gallery${photos.length === 1 ? " year-gallery--single" : ""}"
      data-gallery-year="${escapeAttribute(yearKey)}"
      role="group"
      aria-label="Photos from ${label}"
    >
      ${photos
        .map((photo, index) => {
          const image = `<img class="year-gallery__img" src="${escapeAttribute(
            photo.src,
          )}" alt="${escapeAttribute(photo.alt)}" loading="lazy" decoding="async" />`;

          const content = canEnlarge
            ? `<button
                 class="year-gallery__button"
                 type="button"
                 data-gallery-index="${index}"
                 aria-label="${escapeAttribute(
                   `Enlarge photo ${index + 1} of ${photos.length} from ${label}${
                     photo.caption ? `: ${photo.caption}` : ""
                   }`,
                 )}"
               >${image}</button>`
            : image;

          const captionMarkup = photo.caption
            ? `<figcaption class="year-gallery__caption">${escapeText(
                photo.caption,
              )}</figcaption>`
            : "";

          const favoriteMarkup = `
            <span class="year-gallery__badge" aria-hidden="true">
              ${HEART_ICON}
              <span>Favorite</span>
            </span>
            <button
              class="photo-like"
              type="button"
              data-like-photo
              data-like-year="${escapeAttribute(yearKey)}"
              data-like-src="${escapeAttribute(photo.src)}"
              data-like-index="${index + 1}"
              aria-pressed="false"
              aria-label="${escapeAttribute(
                `Add ${label} photo ${index + 1} to favorites`,
              )}"
            >${HEART_ICON}</button>`;

          return `<figure class="year-gallery__frame">${content}${favoriteMarkup}${captionMarkup}</figure>`;
        })
        .join("")}
    </div>`;
}

let openPhotoLightbox = null;

function setupPhotoLightbox() {
  const root = document.createElement("div");
  root.className = "photo-lightbox";
  root.dataset.photoLightbox = "";
  root.hidden = true;
  root.innerHTML = `
    <div class="photo-lightbox__backdrop" data-lightbox-close aria-hidden="true"></div>
    <div
      class="photo-lightbox__dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="photo-lightbox-caption"
      tabindex="-1"
    >
      <button
        class="photo-lightbox__close"
        type="button"
        data-lightbox-close
        aria-label="Close photo"
      ><span aria-hidden="true">×</span></button>
      <button
        class="photo-lightbox__nav photo-lightbox__nav--prev"
        type="button"
        data-lightbox-prev
        aria-label="Previous photo"
      ><span aria-hidden="true">←</span></button>
      <img class="photo-lightbox__img" data-lightbox-img alt="" />
      <button
        class="photo-lightbox__nav photo-lightbox__nav--next"
        type="button"
        data-lightbox-next
        aria-label="Next photo"
      ><span aria-hidden="true">→</span></button>
      <div class="photo-lightbox__meta">
        <p
          class="photo-lightbox__caption"
          id="photo-lightbox-caption"
          data-lightbox-caption
        ></p>
        <button
          class="photo-like photo-like--lightbox"
          type="button"
          data-lightbox-like
          aria-pressed="false"
          aria-label="Add this photo to favorites"
        >
          ${HEART_ICON}
          <span class="photo-like__label" data-lightbox-like-label>Favorite</span>
        </button>
      </div>
    </div>`;
  document.body.appendChild(root);

  const dialog = root.querySelector(".photo-lightbox__dialog");
  const image = root.querySelector("[data-lightbox-img]");
  const caption = root.querySelector("[data-lightbox-caption]");
  const prev = root.querySelector("[data-lightbox-prev]");
  const next = root.querySelector("[data-lightbox-next]");
  const likeButton = root.querySelector("[data-lightbox-like]");
  const likeLabel = root.querySelector("[data-lightbox-like-label]");
  const pageRegions = [
    ...document.querySelectorAll("body > header, body > main, body > footer"),
  ];

  const state = { photos: [], index: 0, yearKey: "", lastFocused: null };

  function isOpen() {
    return !root.hidden;
  }

  function syncFavoriteButton() {
    const photo = state.photos[state.index];
    const available = Boolean(photo && state.yearKey);

    likeButton.hidden = !available;
    if (!available) return;

    const liked = isPhotoFavorite(state.yearKey, photo);

    likeButton.setAttribute("aria-pressed", String(liked));
    likeButton.setAttribute(
      "aria-label",
      liked
        ? `Remove this ${state.yearKey} photo from favorites`
        : `Add this ${state.yearKey} photo to favorites`,
    );
    likeButton.classList.toggle("is-liked", liked);
    if (likeLabel) likeLabel.textContent = liked ? "Favorited" : "Favorite";
  }

  function paint() {
    const photo = state.photos[state.index];
    if (!photo) return;

    const captionText = photo.caption || photo.alt;

    image.src = photo.src;
    image.alt = photo.alt;
    caption.textContent = captionText;
    caption.hidden = !captionText;

    const many = state.photos.length > 1;
    prev.hidden = !many;
    next.hidden = !many;

    syncFavoriteButton();
  }

  function open(photos, index, trigger, yearKey) {
    if (!Array.isArray(photos) || photos.length === 0) return;

    state.photos = photos;
    state.index = Math.min(Math.max(index, 0), photos.length - 1);
    state.yearKey = yearKey ?? "";
    state.lastFocused =
      trigger instanceof HTMLElement ? trigger : document.activeElement;

    pageRegions.forEach((region) => {
      region.inert = true;
    });
    root.hidden = false;
    document.body.classList.add("is-lightbox-open");
    paint();
    root.querySelector(".photo-lightbox__close")?.focus();
  }

  function close() {
    if (!isOpen()) return;

    root.hidden = true;
    document.body.classList.remove("is-lightbox-open");
    image.removeAttribute("src");
    image.alt = "";
    pageRegions.forEach((region) => {
      region.inert = false;
    });

    const target = state.lastFocused;
    state.lastFocused = null;
    if (target && document.contains(target)) target.focus();
  }

  function step(delta) {
    if (state.photos.length < 2) return;
    state.index =
      (state.index + delta + state.photos.length) % state.photos.length;
    paint();
  }

  root.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-lightbox-like]")) {
      const photo = state.photos[state.index];
      if (photo) toggleFavorite(state.yearKey, photo, likeButton);
      return;
    }
    if (target.closest("[data-lightbox-close]")) {
      close();
      return;
    }
    if (target.closest("[data-lightbox-prev]")) {
      step(-1);
      return;
    }
    if (target.closest("[data-lightbox-next]")) step(1);
  });

  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;

    if (event.key === "Escape") {
      event.preventDefault();
      close();
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      step(-1);
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      step(1);
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = [
      ...dialog.querySelectorAll("button:not([hidden])"),
    ].filter((element) => element.getClientRects().length > 0);

    if (focusable.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  openPhotoLightbox = open;
  updatePhotoLightboxFavorite = syncFavoriteButton;
}

function yearMemoriesMarkup(year) {
  if (!year.memories || year.memories.length === 0) {
    return `<p class="year-detail__placeholder">Memories for ${yearShortLabel(year)} coming soon…</p>`;
  }

  return `
    <ul class="year-detail__memories">
      ${year.memories.map((memory) => `<li>${memory}</li>`).join("")}
    </ul>`;
}

function yearDetailMarkup(year) {
  return `
    <article class="year-detail">
      <p class="year-detail__label">${year.label}</p>
      <h3 class="year-detail__title">${year.title}</h3>
      ${yearMemoriesMarkup(year)}
      ${yearGalleryMarkup(year)}
    </article>`;
}

function renderJourney() {
  const mount = document.querySelector("[data-journey]");
  if (!mount) return;

  const { title, summaryPlaceholder, years } = SITE_CONTENT.journey;

  mount.innerHTML = `
    <div class="journey-card">
      <header class="journey-card__header">
        <span class="journey-card__icon" aria-hidden="true">${SPARKLE_ICON}</span>
        <h2 class="journey-card__title" id="journey-title">${title}</h2>
        <p
          class="journey-card__favorites"
          data-favorites-progress
          aria-live="polite"
          aria-atomic="true"
        >
          <span class="journey-card__favorites-heart" aria-hidden="true">${HEART_ICON}</span>
          <span data-favorites-progress-text>0 / ${SITE_CONTENT.journey.years.length} favorites chosen</span>
        </p>
      </header>

      <div class="timeline" role="group" aria-label="Select a year from our journey">
        ${years
          .map(
            (year) => `
          <button
            class="timeline__pill"
            type="button"
            data-year-id="${year.id}"
            aria-controls="journey-detail"
            aria-expanded="false"
          ><span class="timeline__ornament timeline__ornament--${year.id}"><span class="timeline__ornament-cap" aria-hidden="true"></span><span class="timeline__ornament-body" aria-hidden="true"></span><span class="timeline__favorite" data-year-favorite="${escapeAttribute(globeYearKey(year))}" aria-hidden="true">${HEART_ICON}</span></span><span class="timeline__year">${year.label}</span></button>`,
          )
          .join('<span class="timeline__connector" aria-hidden="true"></span>')}
      </div>

      <div
        class="journey-detail"
        id="journey-detail"
        role="region"
        aria-live="polite"
        hidden
      ></div>

      <div
        class="journey-full"
        id="journey-full"
        role="region"
        aria-label="Full timeline from 2022 through 2026"
        hidden
      ></div>

      <div class="journey-card__footer">
        <p class="journey-card__summary">${summaryPlaceholder}</p>
        <button
          class="button journey-card__toggle"
          type="button"
          data-journey-toggle
          aria-expanded="false"
          aria-controls="journey-full"
        >
          View Timeline
          <span class="button__icon" aria-hidden="true">→</span>
        </button>
      </div>
    </div>`;

  bindJourney();
}

function bindJourney() {
  const section = document.querySelector("[data-journey]");
  if (!section) return;

  const pills = [...section.querySelectorAll(".timeline__pill")];
  const detail = section.querySelector("#journey-detail");
  const full = section.querySelector("#journey-full");
  const toggle = section.querySelector("[data-journey-toggle]");
  const { years } = SITE_CONTENT.journey;

  function paint() {
    const activeId = JOURNEY_STATE.activeYearId;

    pills.forEach((pill) => {
      const isActive = pill.dataset.yearId === activeId;
      pill.classList.toggle("is-active", isActive);
      pill.setAttribute("aria-expanded", String(isActive));
    });

    const activeYear = years.find((year) => year.id === activeId);
    if (activeYear) {
      detail.innerHTML = yearDetailMarkup(activeYear);
      detail.hidden = false;
    } else {
      detail.innerHTML = "";
      detail.hidden = true;
    }

    full.hidden = !JOURNEY_STATE.fullView;
    toggle.setAttribute("aria-expanded", String(JOURNEY_STATE.fullView));
    toggle.innerHTML = JOURNEY_STATE.fullView
      ? `Collapse Timeline <span class="button__icon" aria-hidden="true">↑</span>`
      : `View Timeline <span class="button__icon" aria-hidden="true">→</span>`;

    // Year panels are rendered after the initial paint, so re-apply likes.
    paintFavoritesUI();
  }

  function revealActiveDetail() {
    if (detail.hidden) return;
    if (!window.matchMedia("(max-width: 1024px)").matches) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    requestAnimationFrame(() => {
      detail.scrollIntoView({
        behavior: reduceMotion ? "auto" : "smooth",
        block: "nearest",
      });
    });
  }

  pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      JOURNEY_STATE.activeYearId = pill.dataset.yearId;
      JOURNEY_STATE.fullView = false;
      full.innerHTML = "";
      paint();
      revealActiveDetail();
    });
  });

  // Delegated so it keeps working after the detail/full panels re-render.
  section.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest("[data-gallery-index]");
    if (!button) return;

    const gallery = button.closest("[data-gallery-year]");
    const yearKey = gallery?.dataset.galleryYear;
    const year = years.find((entry) => globeYearKey(entry) === yearKey);
    if (!year) return;

    const photos = yearPhotos(year);
    const index = Number(button.dataset.galleryIndex);
    if (!Number.isInteger(index) || !photos[index]) return;

    openPhotoLightbox?.(photos, index, button, yearKey);
  });

  toggle.addEventListener("click", () => {
    JOURNEY_STATE.fullView = !JOURNEY_STATE.fullView;

    if (JOURNEY_STATE.fullView) {
      JOURNEY_STATE.activeYearId = null;
      full.innerHTML = years.map((year) => yearDetailMarkup(year)).join("");
    } else {
      full.innerHTML = "";
    }

    paint();
  });

  paint();
}

/* -------------------------------------------------------------------------- */
/*  Personal letter                                                           */
/* -------------------------------------------------------------------------- */

function renderLetter() {
  const mount = document.querySelector("[data-letter]");
  const modalRoot = document.querySelector("[data-letter-modal-root]");
  if (!mount || !modalRoot) return;

  const { title, preview } = SITE_CONTENT.letter;

  mount.innerHTML = `
    <div class="letter-card">
      <button
        class="letter-card__hit"
        type="button"
        data-open-letter
        aria-label="Open the personal letter"
        aria-haspopup="dialog"
        aria-controls="letter-modal"
      ></button>

      <div class="letter-card__body">
        <span class="letter-card__icon" aria-hidden="true">${LETTER_ICON}</span>
        <h2 class="letter-card__title" id="letter-title">${title}</h2>
        <p class="letter-card__preview">${preview}</p>
      </div>

      <div class="letter-card__stamp" aria-hidden="true">
        <span>PINE</span>
        <strong>25</strong>
      </div>

      <div class="letter-card__cta" aria-hidden="true">
        <span class="letter-card__cta-label">
          Click to open
          <span class="button__icon">→</span>
        </span>
        <span class="letter-card__seal">${WAX_SEAL_ICON}</span>
      </div>
    </div>`;

  modalRoot.innerHTML = `
    <div class="letter-modal" id="letter-modal" data-letter-modal hidden>
      <div class="letter-modal__backdrop" data-letter-close aria-hidden="true"></div>
      <div
        class="letter-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="letter-modal-title"
        aria-describedby="letter-modal-body"
        tabindex="-1"
      >
        <button
          class="letter-modal__close"
          type="button"
          data-letter-close
          aria-label="Close letter"
        ><span aria-hidden="true">×</span></button>

        <div class="letter-modal__envelope-scene" aria-hidden="true">
          <div class="envelope close">
            <div class="envelope-body"></div>
            <div class="envelope-letter">
              <span class="preview-title">${SITE_CONTENT.letter.greeting}</span>
              <span class="words line1"></span>
              <span class="words line2"></span>
              <span class="words line3"></span>
              <span class="words line4"></span>
            </div>
            <div class="hearts">
              <span class="heart heart--one"></span>
              <span class="heart heart--two"></span>
              <span class="heart heart--three"></span>
              <span class="heart heart--four"></span>
            </div>
            <div class="pocket">
              <span class="pocket-fold pocket-fold--left"></span>
              <span class="pocket-fold pocket-fold--right"></span>
              <span class="pocket-fold pocket-fold--bottom"></span>
            </div>
            <div class="flap"></div>
            <span class="wax-seal">${WAX_SEAL_ICON}</span>
          </div>
        </div>

        <article class="letter-modal__paper" id="letter-modal-body" tabindex="0">
          <h2 class="letter-modal__title" id="letter-modal-title">${title}</h2>
          <p class="letter-modal__greeting">${SITE_CONTENT.letter.greeting}</p>
          ${SITE_CONTENT.letter.paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
          <p class="letter-modal__signature">${SITE_CONTENT.letter.signature}</p>
        </article>
      </div>
    </div>`;
}

function setupLetterModal() {
  const modal = document.querySelector("[data-letter-modal]");
  const dialog = modal?.querySelector(".letter-modal__dialog");
  const envelope = modal?.querySelector(".envelope");
  if (!modal || !dialog || !envelope) return;

  const triggers = [...document.querySelectorAll("[data-open-letter]")];
  const closeControls = [...modal.querySelectorAll("[data-letter-close]")];
  const pageRegions = [
    ...document.querySelectorAll("body > header, body > main, body > footer"),
  ];
  let lastFocused = null;
  let animationTimers = [];

  function isOpen() {
    return !modal.hidden;
  }

  function getFocusable() {
    const selector =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return [...dialog.querySelectorAll(selector)].filter(
      (element) => element.getClientRects().length > 0,
    );
  }

  function openModal(trigger) {
    if (isOpen()) return;

    clearAnimationTimers();
    modal.classList.remove("is-open", "is-reading");
    envelope.classList.remove("open", "is-rising");
    envelope.classList.add("close");

    lastFocused =
      trigger instanceof HTMLElement ? trigger : document.activeElement;
    pageRegions.forEach((region) => {
      region.inert = true;
    });
    modal.hidden = false;
    document.body.classList.add("is-modal-open");

    const letterBody = modal.querySelector(".letter-modal__paper");
    if (letterBody) letterBody.scrollTop = 0;

    modal.classList.add("is-open");
    modal.querySelector(".letter-modal__close")?.focus();

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      modal.classList.add("is-reading");
      return;
    }

    scheduleAnimation(() => {
      envelope.classList.remove("close");
      envelope.classList.add("open");
    }, 180);
    scheduleAnimation(() => envelope.classList.add("is-rising"), 450);
    scheduleAnimation(() => modal.classList.add("is-reading"), 1250);
  }

  function scheduleAnimation(callback, delay) {
    const timer = window.setTimeout(() => {
      if (isOpen()) callback();
    }, delay);
    animationTimers.push(timer);
  }

  function clearAnimationTimers() {
    animationTimers.forEach((timer) => window.clearTimeout(timer));
    animationTimers = [];
  }

  function closeModal() {
    if (!isOpen()) return;

    clearAnimationTimers();
    modal.hidden = true;
    modal.classList.remove("is-open", "is-reading");
    envelope.classList.remove("open", "is-rising");
    envelope.classList.add("close");
    document.body.classList.remove("is-modal-open");
    pageRegions.forEach((region) => {
      region.inert = false;
    });

    const target = lastFocused;
    lastFocused = null;
    if (
      target &&
      document.contains(target) &&
      typeof target.focus === "function"
    ) {
      target.focus();
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      event.preventDefault();
      openModal(trigger);
    });
  });

  closeControls.forEach((control) => {
    control.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (!isOpen()) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = getFocusable();
    if (focusable.length === 0) {
      event.preventDefault();
      dialog.focus();
      return;
    }

    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    const current = document.activeElement;

    if (event.shiftKey) {
      if (current === first || !dialog.contains(current)) {
        event.preventDefault();
        last.focus();
      }
    } else if (current === last || !dialog.contains(current)) {
      event.preventDefault();
      first.focus();
    }
  });
}

/* -------------------------------------------------------------------------- */
/*  Favorite heart burst                                                      */
/* -------------------------------------------------------------------------- */

const HEART_BURST_COLORS = ["#8f2430", "#c45b6b", "#c8a253"];
const HEART_BURST_COUNT = 12;
const heartMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const bumpHandlersBound = new WeakSet();

let heartBurstLayer = null;

function ensureHeartBurstLayer() {
  if (heartBurstLayer && document.contains(heartBurstLayer)) {
    return heartBurstLayer;
  }

  heartBurstLayer = document.createElement("div");
  heartBurstLayer.className = "heart-burst-layer";
  heartBurstLayer.setAttribute("aria-hidden", "true");
  document.body.appendChild(heartBurstLayer);

  return heartBurstLayer;
}

/** Burst + spring only on like, never on unlike. */
function celebrateFavorite(button) {
  if (!(button instanceof HTMLElement) || heartMotionQuery.matches) return;

  bumpFavoriteButton(button);
  burstFavoriteHearts(button);
}

function bumpFavoriteButton(button) {
  if (!bumpHandlersBound.has(button)) {
    bumpHandlersBound.add(button);
    button.addEventListener("animationend", (event) => {
      if (event.animationName === "favorite-pop") {
        button.classList.remove("is-bumping");
      }
    });
  }

  // Restart the spring cleanly when the same button is tapped again.
  button.classList.remove("is-bumping");
  void button.offsetWidth;
  button.classList.add("is-bumping");
}

function burstFavoriteHearts(button) {
  const rect = button.getBoundingClientRect();
  if (rect.width === 0 && rect.height === 0) return;

  const layer = ensureHeartBurstLayer();
  const originX = rect.left + rect.width / 2;
  const originY = rect.top + rect.height / 2;
  const fragment = document.createDocumentFragment();
  const nodes = [];

  // The spread follows the viewport so the burst reads the same on a phone
  // and on a 1920px monitor.
  const ratio = Math.min(Math.max(window.innerWidth / 1440, 0.72), 1.3);

  const ring = document.createElement("span");
  ring.className = "heart-burst__ring";
  ring.style.left = `${originX}px`;
  ring.style.top = `${originY}px`;
  ring.style.setProperty("--burst-ratio", ratio.toFixed(2));
  ring.addEventListener("animationend", () => ring.remove(), { once: true });
  fragment.appendChild(ring);
  nodes.push(ring);

  for (let index = 0; index < HEART_BURST_COUNT; index += 1) {
    const angle =
      (index / HEART_BURST_COUNT) * Math.PI * 2 + (Math.random() - 0.5) * 0.46;
    const distance = (54 + Math.random() * 66) * ratio;
    const size = (14 + Math.random() * 8) * ratio;

    const particle = document.createElement("span");
    particle.className = "heart-burst__particle";
    particle.style.left = `${originX}px`;
    particle.style.top = `${originY}px`;
    particle.style.color = HEART_BURST_COLORS[index % HEART_BURST_COLORS.length];
    particle.style.setProperty(
      "--burst-x",
      `${Math.cos(angle) * distance}px`,
    );
    particle.style.setProperty(
      "--burst-y",
      `${Math.sin(angle) * distance}px`,
    );
    particle.style.setProperty(
      "--burst-rotate",
      `${Math.round((Math.random() - 0.5) * 90)}deg`,
    );
    particle.style.setProperty(
      "--burst-start-rotate",
      `${Math.round((Math.random() - 0.5) * 24)}deg`,
    );
    particle.style.setProperty(
      "--burst-scale",
      (0.78 + Math.random() * 0.42).toFixed(2),
    );
    particle.style.setProperty("--burst-size", `${size.toFixed(1)}px`);
    particle.style.setProperty(
      "--burst-duration",
      `${600 + Math.round(Math.random() * 150)}ms`,
    );
    particle.style.setProperty(
      "--burst-delay",
      `${Math.round(Math.random() * 60)}ms`,
    );

    particle.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${HEART_PATH}"/></svg>`;
    particle.addEventListener("animationend", () => particle.remove(), {
      once: true,
    });
    fragment.appendChild(particle);
    nodes.push(particle);
  }

  layer.appendChild(fragment);

  // Safety net: never leave nodes behind if an animationend is missed.
  window.setTimeout(() => {
    nodes.forEach((node) => node.remove());
  }, 1100);
}

function setupFavorites() {
  // Delegated so likes keep working after a year panel re-renders.
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    const button = target.closest("[data-like-photo]");
    if (!button) return;

    event.preventDefault();

    const yearKey = button.dataset.likeYear;
    const photo = photosForYearKey(yearKey).find(
      (entry) => entry.src === button.dataset.likeSrc,
    );
    if (!photo) return;

    toggleFavorite(yearKey, photo, button);
  });

  // Drop any hearts still in flight if motion is turned off mid-burst.
  heartMotionQuery.addEventListener("change", (event) => {
    if (event.matches) heartBurstLayer?.replaceChildren();
  });

  paintFavoritesUI();
  emitFavoritesUpdated();
}

/* -------------------------------------------------------------------------- */
/*  Ambient snowfall                                                          */
/* -------------------------------------------------------------------------- */

function setupSnowfall() {
  const toggle = document.querySelector("[data-snow-toggle]");
  const label = document.querySelector("[data-snow-label]");
  if (!toggle) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let canvas = null;
  let context = null;
  let flakes = [];
  let animationFrame = null;
  let enabled = !reduceMotion.matches;

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function createFlakes() {
    const count = Math.min(
      72,
      Math.max(28, Math.floor(window.innerWidth / 20)),
    );
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      radius: 0.8 + Math.random() * 1.8,
      speed: 0.18 + Math.random() * 0.52,
      drift: (Math.random() - 0.5) * 0.18,
      opacity: 0.24 + Math.random() * 0.42,
    }));
  }

  function draw() {
    if (!context || !enabled) return;
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    flakes.forEach((flake) => {
      flake.y += flake.speed;
      flake.x += flake.drift;

      if (flake.y > window.innerHeight + 4) {
        flake.y = -4;
        flake.x = Math.random() * window.innerWidth;
      }
      if (flake.x > window.innerWidth + 4) flake.x = -4;
      if (flake.x < -4) flake.x = window.innerWidth + 4;

      context.beginPath();
      context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
      context.fillStyle = `rgba(255, 253, 248, ${flake.opacity})`;
      context.fill();
    });

    animationFrame = window.requestAnimationFrame(draw);
  }

  function stop() {
    enabled = false;
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = null;
    if (context && canvas)
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }

  function start() {
    if (reduceMotion.matches) return;
    enabled = true;
    if (!canvas) {
      canvas = document.createElement("canvas");
      canvas.className = "snow-canvas";
      canvas.setAttribute("aria-hidden", "true");
      document.body.appendChild(canvas);
      context = canvas.getContext("2d");
      resizeCanvas();
      createFlakes();
    }
    if (!animationFrame) draw();
  }

  function paintToggle() {
    toggle.setAttribute("aria-pressed", String(enabled));
    toggle.setAttribute(
      "aria-label",
      enabled ? "Turn snow off" : "Turn snow on",
    );
    if (label) label.textContent = enabled ? "Snow: On" : "Snow: Off";
  }

  toggle.addEventListener("click", () => {
    if (enabled) stop();
    else start();
    paintToggle();
  });

  window.addEventListener("resize", () => {
    if (canvas) {
      resizeCanvas();
      createFlakes();
    }
  });

  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) stop();
    paintToggle();
  });

  if (enabled) start();
  paintToggle();
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

function renderFooter() {
  const footer = document.querySelector("[data-site-footer]");
  if (!footer) return;

  footer.innerHTML = `
    <div class="site-footer__inner">
      <div class="site-footer__divider" aria-hidden="true">${PINE_ICON}</div>
      <p>${SITE_CONTENT.footer}</p>
    </div>`;
}

/* -------------------------------------------------------------------------- */
/*  Init                                                                      */
/* -------------------------------------------------------------------------- */

function init() {
  renderHeader();
  renderHero();
  renderJourney();
  renderLetter();
  renderFooter();
  setupLetterModal();
  setupPhotoLightbox();
  setupFavorites();
  setupSnowfall();
}

init();
