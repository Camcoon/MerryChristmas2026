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

function yearGalleryMarkup(year) {
  const label = yearShortLabel(year);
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
      data-gallery-year="${escapeAttribute(globeYearKey(year))}"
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

          return `<figure class="year-gallery__frame">${content}${captionMarkup}</figure>`;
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
      <p
        class="photo-lightbox__caption"
        id="photo-lightbox-caption"
        data-lightbox-caption
      ></p>
    </div>`;
  document.body.appendChild(root);

  const dialog = root.querySelector(".photo-lightbox__dialog");
  const image = root.querySelector("[data-lightbox-img]");
  const caption = root.querySelector("[data-lightbox-caption]");
  const prev = root.querySelector("[data-lightbox-prev]");
  const next = root.querySelector("[data-lightbox-next]");
  const pageRegions = [
    ...document.querySelectorAll("body > header, body > main, body > footer"),
  ];

  const state = { photos: [], index: 0, lastFocused: null };

  function isOpen() {
    return !root.hidden;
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
  }

  function open(photos, index, trigger) {
    if (!Array.isArray(photos) || photos.length === 0) return;

    state.photos = photos;
    state.index = Math.min(Math.max(index, 0), photos.length - 1);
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
          ><span class="timeline__ornament timeline__ornament--${year.id}"><span class="timeline__ornament-cap" aria-hidden="true"></span><span class="timeline__ornament-body" aria-hidden="true"></span></span><span class="timeline__year">${year.label}</span></button>`,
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

    openPhotoLightbox?.(photos, index, button);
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
      <div class="letter-card__stamp" aria-hidden="true">
        <span>PINE</span>
        <strong>25</strong>
      </div>
      <button
        class="letter-card__hit"
        type="button"
        data-open-letter
        aria-label="Open the personal letter"
        aria-haspopup="dialog"
        aria-controls="letter-modal"
      ></button>
      <span class="letter-card__seal" aria-hidden="true">${WAX_SEAL_ICON}</span>
      <h2 class="letter-card__title" id="letter-title">${title}</h2>
      <p class="letter-card__preview">${preview}</p>
      <span class="letter-card__cta" aria-hidden="true">
        Click to open
        <span class="button__icon">→</span>
      </span>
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
  setupSnowfall();
}

init();
