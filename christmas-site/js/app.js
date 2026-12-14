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
/*  Music — opt-in, fades in over ~1.2s and out over ~400ms                   */
/* -------------------------------------------------------------------------- */

const AUDIO_TRACKS = (
  Array.isArray(window.SITE_AUDIO) ? window.SITE_AUDIO : []
).filter((track) => track && typeof track.src === "string" && track.src);

const MUSIC_TARGET_VOLUME = 0.38;
const MUSIC_FADE_IN_MS = 1200;
const MUSIC_FADE_OUT_MS = 400;

let musicAudio = null;
let musicTrackIndex = 0;
let musicOn = false;
let musicWanted = false;
let musicWasPlayingOnHide = false;
let musicFadeFrame = 0;

function hasMusicTracks() {
  return AUDIO_TRACKS.length > 0;
}

function musicButton() {
  return document.querySelector("[data-music-toggle]");
}

function ensureMusicAudio() {
  if (!hasMusicTracks()) return null;
  if (musicAudio) return musicAudio;

  const audio = document.createElement("audio");
  audio.className = "site-audio";
  audio.preload = "none";
  audio.setAttribute("playsinline", "");
  audio.hidden = true;
  audio.setAttribute("aria-hidden", "true");
  audio.volume = 0;
  // A single track loops; a playlist advances in `handleMusicEnded`.
  audio.loop = AUDIO_TRACKS.length === 1;
  audio.addEventListener("ended", handleMusicEnded);

  // No `src` is set until the first deliberate tap, so an opt-out page makes
  // zero audio requests.
  document.body.appendChild(audio);
  musicAudio = audio;
  return audio;
}

function paintMusicButton() {
  const button = musicButton();
  if (!button) return;

  button.setAttribute("aria-pressed", String(musicOn));
  button.setAttribute(
    "aria-label",
    musicOn ? SITE_CONTENT.music.pauseLabel : SITE_CONTENT.music.playLabel,
  );
  const label = button.querySelector("[data-music-label]");
  if (label) {
    label.textContent = musicOn
      ? SITE_CONTENT.music.onLabel
      : SITE_CONTENT.music.offLabel;
  }
  button.classList.toggle("is-playing", musicOn);
}

function cancelMusicFade() {
  if (musicFadeFrame) window.cancelAnimationFrame(musicFadeFrame);
  musicFadeFrame = 0;
}

/** Smooth volume change on rAF; optionally pauses once it reaches the target. */
function fadeMusicVolume(target, duration, { pauseAtEnd = false } = {}) {
  const audio = musicAudio;
  if (!audio) return Promise.resolve();

  cancelMusicFade();
  const from = Number.isFinite(audio.volume) ? audio.volume : 0;
  const to = Math.min(Math.max(target, 0), 1);
  const start = performance.now();

  return new Promise((resolve) => {
    function step(now) {
      const t = duration <= 0 ? 1 : Math.min((now - start) / duration, 1);
      audio.volume = Math.min(Math.max(from + (to - from) * t, 0), 1);

      if (t < 1) {
        musicFadeFrame = window.requestAnimationFrame(step);
        return;
      }

      musicFadeFrame = 0;
      if (pauseAtEnd) audio.pause();
      resolve();
    }

    musicFadeFrame = window.requestAnimationFrame(step);
  });
}

function startMusic() {
  if (!hasMusicTracks()) return false;

  const audio = ensureMusicAudio();
  if (!audio) return false;

  if (!audio.src) {
    musicTrackIndex = 0;
    audio.src = AUDIO_TRACKS[musicTrackIndex].src;
  }

  musicWanted = true;
  musicOn = true;

  // Called directly inside the tap that unlocked the page (or the Music pill),
  // so iOS/iPadOS sees a real user gesture and allows playback.
  const playback = audio.play();
  if (playback && typeof playback.catch === "function") {
    playback.catch(() => {
      musicOn = false;
      musicWanted = false;
      paintMusicButton();
    });
  }

  fadeMusicVolume(MUSIC_TARGET_VOLUME, MUSIC_FADE_IN_MS);
  paintMusicButton();
  return true;
}

function stopMusic() {
  musicOn = false;
  musicWanted = false;
  if (musicAudio) {
    fadeMusicVolume(0, MUSIC_FADE_OUT_MS, { pauseAtEnd: true });
  }
  paintMusicButton();
}

/** Used when the tab is hidden: silence at once, no fade tail. */
function pauseMusicImmediately() {
  if (!musicAudio) {
    musicOn = false;
    return;
  }
  cancelMusicFade();
  musicAudio.volume = 0;
  musicAudio.pause();
  musicOn = false;
  paintMusicButton();
}

function handleMusicEnded() {
  if (!hasMusicTracks() || !musicOn) return;

  musicTrackIndex = (musicTrackIndex + 1) % AUDIO_TRACKS.length;
  const audio = musicAudio;
  if (!audio) return;

  audio.src = AUDIO_TRACKS[musicTrackIndex].src;
  audio.volume = MUSIC_TARGET_VOLUME;
  const playback = audio.play();
  if (playback && typeof playback.catch === "function") {
    playback.catch(() => {
      musicOn = false;
      musicWanted = false;
      paintMusicButton();
    });
  }
}

function setupMusic() {
  const button = musicButton();
  const header = document.querySelector("[data-site-header]");

  if (!hasMusicTracks()) {
    // Empty assets/audio/: the pill hides and nothing is ever requested.
    if (button) button.hidden = true;
    header?.classList.remove("has-music");
    window.ChristmasMusic = {
      hasTracks: () => false,
      isOn: () => false,
      start: () => false,
      stop: () => {},
    };
    return;
  }

  header?.classList.add("has-music");
  if (button) {
    button.hidden = false;
    button.addEventListener("click", () => {
      if (musicOn) stopMusic();
      else startMusic();
    });
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (musicAudio && !musicAudio.paused) {
        musicWasPlayingOnHide = musicOn && musicWanted;
        pauseMusicImmediately();
      }
      return;
    }

    if (musicWasPlayingOnHide) {
      musicWasPlayingOnHide = false;
      startMusic();
    }
  });

  paintMusicButton();

  window.ChristmasMusic = {
    hasTracks: hasMusicTracks,
    isOn: () => musicOn,
    start: startMusic,
    stop: stopMusic,
  };
}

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
        <button
          class="music-toggle"
          type="button"
          aria-label="${SITE_CONTENT.music.playLabel}"
          aria-pressed="false"
          data-music-toggle
          hidden
        >
          <span class="music-toggle__dot" aria-hidden="true"></span>
          <span data-music-label>${SITE_CONTENT.music.offLabel}</span>
        </button>
      </nav>
    </div>`;
}

/* -------------------------------------------------------------------------- */
/*  Toast                                                                     */
/* -------------------------------------------------------------------------- */

let toastTimeout = 0;
let activeToast = null;

function dismissToast(toast = activeToast) {
  if (!toast) return;

  window.clearTimeout(toastTimeout);
  toastTimeout = 0;
  toast.classList.remove("is-visible");
  if (activeToast === toast) activeToast = null;

  window.setTimeout(() => toast.remove(), 260);
}

function showToast({ title, body, actionLabel, onAction, duration = 7000 } = {}) {
  const region = document.querySelector("[data-toast-region]");
  if (!region || !title) return;

  dismissToast();
  region.replaceChildren();

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");

  const copy = document.createElement("div");
  copy.className = "toast__copy";

  const heading = document.createElement("p");
  heading.className = "toast__title";
  heading.textContent = title;
  copy.appendChild(heading);

  if (body) {
    const text = document.createElement("p");
    text.className = "toast__body";
    text.textContent = body;
    copy.appendChild(text);
  }

  toast.appendChild(copy);

  const actions = document.createElement("div");
  actions.className = "toast__actions";

  if (actionLabel && typeof onAction === "function") {
    const action = document.createElement("button");
    action.className = "toast__action";
    action.type = "button";
    action.textContent = actionLabel;
    action.addEventListener("click", () => {
      dismissToast(toast);
      onAction();
    });
    actions.appendChild(action);
  }

  const close = document.createElement("button");
  close.className = "toast__close";
  close.type = "button";
  close.setAttribute("aria-label", "Dismiss message");
  close.innerHTML = '<span aria-hidden="true">×</span>';
  close.addEventListener("click", () => dismissToast(toast));
  actions.appendChild(close);

  toast.appendChild(actions);
  region.appendChild(toast);

  activeToast = toast;
  window.requestAnimationFrame(() => toast.classList.add("is-visible"));
  toastTimeout = window.setTimeout(() => dismissToast(toast), duration);
}

/* -------------------------------------------------------------------------- */
/*  Gift cover — "Tap to Unwrap"                                              */
/* -------------------------------------------------------------------------- */

const UNWRAP_STORAGE_KEY = "christmas:unwrapped:v1";

function hasBeenUnwrapped() {
  try {
    return sessionStorage.getItem(UNWRAP_STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

function rememberUnwrapped() {
  try {
    sessionStorage.setItem(UNWRAP_STORAGE_KEY, "1");
  } catch {
    // Private mode / blocked storage: the cover still opens for this page.
  }
}

function renderUnwrap() {
  const root = document.querySelector("[data-unwrap-root]");
  if (!root) return;

  const params = new URLSearchParams(window.location.search);
  const forceUnwrap = params.get("unwrap") === "1";
  const previewSlideshow = params.get("previewSlideshow") === "1";
  const shouldShow = forceUnwrap || (!hasBeenUnwrapped() && !previewSlideshow);

  if (!shouldShow) {
    root.replaceChildren();
    return;
  }

  const copy = SITE_CONTENT.unwrap;
  const withTracks = hasMusicTracks();
  const quietLabel = withTracks ? copy.musicOptOut : copy.secondaryCta;

  root.innerHTML = `
    <div
      class="unwrap"
      data-unwrap
      role="dialog"
      aria-modal="true"
      aria-labelledby="unwrap-title"
      aria-describedby="unwrap-subtitle"
    >
      <div class="unwrap__curtain unwrap__curtain--left" aria-hidden="true"></div>
      <div class="unwrap__curtain unwrap__curtain--right" aria-hidden="true"></div>
      <div class="unwrap__ribbon unwrap__ribbon--vertical" aria-hidden="true"></div>
      <div class="unwrap__ribbon unwrap__ribbon--horizontal" aria-hidden="true"></div>

      <div class="unwrap__seal" aria-hidden="true">
        <span class="unwrap__seal-rim"></span>
        <span class="unwrap__seal-monogram">${copy.sealMonogram}</span>
      </div>

      <div class="unwrap__tag" aria-hidden="true">
        <span class="unwrap__tag-hole"></span>
        <span class="unwrap__tag-text">${copy.tag}</span>
      </div>

      <div class="unwrap__content">
        <p class="unwrap__eyebrow">${copy.eyebrow}</p>
        <h1 class="unwrap__title" id="unwrap-title">${copy.title}</h1>
        <p class="unwrap__subtitle" id="unwrap-subtitle">${copy.subtitle}</p>
        <div class="unwrap__actions">
          <button class="unwrap__primary" type="button" data-unwrap-go>
            <span>${copy.primaryCta}</span>
            <span class="unwrap__primary-icon" aria-hidden="true">${SPARKLE_ICON}</span>
          </button>
          <button class="unwrap__quiet" type="button" data-unwrap-quiet>
            ${quietLabel}
          </button>
        </div>
        ${withTracks ? `<p class="unwrap__hint">${copy.hint}</p>` : ""}
      </div>
    </div>`;

  const overlay = root.querySelector("[data-unwrap]");
  const primary = overlay?.querySelector("[data-unwrap-go]");
  if (!overlay || !primary) return;

  const pageRegions = [
    ...document.querySelectorAll("body > header, body > main, body > footer"),
  ];
  let unwrapping = false;

  pageRegions.forEach((region) => {
    region.inert = true;
  });
  document.body.classList.add("is-wrapped");

  window.requestAnimationFrame(() => primary.focus({ preventScroll: true }));

  function finish() {
    rememberUnwrapped();
    overlay.hidden = true;
    overlay.remove();
    document.body.classList.remove("is-wrapped");
    pageRegions.forEach((region) => {
      region.inert = false;
    });

    if (forceUnwrap) {
      const url = new URL(window.location.href);
      url.searchParams.delete("unwrap");
      const next = `${url.pathname}${url.search}${url.hash}`;
      try {
        window.history.replaceState({}, "", next);
      } catch {
        // A file:// origin can refuse replaceState; the cover still opened.
      }
    }

    const focusTarget =
      document.querySelector(".brand") ?? document.querySelector("main");
    if (focusTarget instanceof HTMLElement) {
      focusTarget.focus({ preventScroll: true });
    }
  }

  function unwrap({ withMusic }) {
    if (unwrapping) return;
    unwrapping = true;
    rememberUnwrapped();

    // This runs inside the tap/click call stack on purpose: iOS/iPadOS only
    // allows audio.play() while a user gesture is still active.
    if (withMusic) startMusic();

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    overlay.classList.add("is-opening");

    window.setTimeout(finish, reduceMotion ? 380 : 880);
  }

  overlay.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-unwrap-quiet]")) {
      unwrap({ withMusic: false });
      return;
    }
    // The whole gift cover is the primary action.
    unwrap({ withMusic: true });
  });

  overlay.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      unwrap({ withMusic: false });
      return;
    }

    if (event.key !== "Tab") return;

    const focusable = [primary, overlay.querySelector("[data-unwrap-quiet]")].filter(
      (element) => element instanceof HTMLElement,
    );
    if (focusable.length < 2) return;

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

/**
 * The editable placeholder every globe photo falls back to until its real
 * caption is written in content.js. Matches 2022's existing wording exactly.
 */
function fallbackCaption(yearKey, index) {
  return `${yearKey} Memory #${index + 1} — caption coming soon`;
}

/** Keeps only well-formed `{ src, alt, filename }` entries from a manifest. */
function normalisePhotos(value, yearKey) {
  if (!Array.isArray(value)) return [];

  return value
    .filter((photo) => photo && typeof photo.src === "string" && photo.src)
    .map((photo, index) => {
      const filename = photo.filename || photoFilename(photo.src);
      const caption =
        captionFor(yearKey, filename) ||
        (yearKey ? fallbackCaption(yearKey, index) : "");

      return {
        src: photo.src,
        filename,
        caption,
        alt: caption || (typeof photo.alt === "string" ? photo.alt : ""),
        width: Number.isFinite(photo.width) ? photo.width : null,
        height: Number.isFinite(photo.height) ? photo.height : null,
        orientation:
          ["portrait", "landscape", "square"].includes(photo.orientation)
            ? photo.orientation
            : imageOrientation(photo.width, photo.height),
      };
    });
}

function imageOrientation(width, height) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || !width || !height) {
    return null;
  }
  if (width === height) return "square";
  return width > height ? "landscape" : "portrait";
}

function needsContainFit(width, height) {
  if (!Number.isFinite(width) || !Number.isFinite(height) || !width || !height) {
    return false;
  }

  const aspectRatio = width / height;
  return aspectRatio < 0.85 || aspectRatio > 1.85;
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
 * Unlocks the "Best Moments" reel once 2022–2026 each have a favorite.
 * `openFavoritesSlideshow()` stays the single entry point; the reel is rendered
 * by the Best Moments module further down this file.
 */
const FAVORITES_SLIDESHOW_ENABLED = true;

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

/** The single entry point for the reel; rendered by the Best Moments module. */
function openFavoritesSlideshow(orderedFavorites) {
  if (!FAVORITES_SLIDESHOW_ENABLED) return;
  openBestMoments({ orderedFavorites });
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

  // Keep the in-card unlock button in sync without auto-opening the reel.
  updateBestMomentsUnlock();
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
  const wasAllLiked = areAllYearsLiked();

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

  if (!wasFavorite && !wasAllLiked && areAllYearsLiked()) {
    showBestMomentsUnlockToast();
  }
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
  openBestMoments,
  previewBestMoments,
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
      data-photo-count="${photos.length}"
      data-layout="${photos.length <= 6 ? photos.length : "many"}"
      role="group"
      aria-label="Photos from ${label}"
    >
      ${photos
        .map((photo, index) => {
          const manualFit =
            SITE_CONTENT.photoFit?.[yearKey]?.[photo.filename] === "contain";
          const shouldContain =
            manualFit ||
            (photos.length !== 5 && needsContainFit(photo.width, photo.height));
          const focus = SITE_CONTENT.photoFocus?.[yearKey]?.[photo.filename];
          const objectPosition =
            typeof focus === "string" && CSS.supports("object-position", focus)
              ? ` style="object-position: ${escapeAttribute(focus)}"`
              : "";
          const image = `<img class="year-gallery__img" src="${escapeAttribute(
            photo.src,
          )}" alt="${escapeAttribute(photo.alt)}"${objectPosition} loading="lazy" decoding="async" />`;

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

          const caption = photo.caption || fallbackCaption(yearKey, index);
          const captionMarkup = `<figcaption class="year-gallery__caption">${escapeText(
            caption,
          )}</figcaption>`;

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

          return `<figure class="year-gallery__frame" data-orientation="${escapeAttribute(
            photo.orientation || "unknown",
          )}"${shouldContain ? ' data-fit="contain"' : ""}>${content}${favoriteMarkup}${captionMarkup}</figure>`;
        })
        .join("")}
    </div>`;
}

let openPhotoLightbox = null;

function setupPhotoLightbox() {
  document.addEventListener(
    "load",
    (event) => {
      const image = event.target;
      if (
        !(image instanceof HTMLImageElement) ||
        !image.matches(".year-gallery__img")
      ) {
        return;
      }

      const figure = image.closest(".year-gallery__frame");
      if (!figure) return;

      if (figure.dataset.orientation === "unknown") {
        figure.dataset.orientation =
          imageOrientation(image.naturalWidth, image.naturalHeight) || "square";
      }

      const gallery = figure.closest(".year-gallery");
      if (
        gallery?.dataset.layout !== "5" &&
        !figure.dataset.fit &&
        needsContainFit(image.naturalWidth, image.naturalHeight)
      ) {
        figure.dataset.fit = "contain";
      }
    },
    true,
  );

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

    const captionText =
      photo.caption ||
      (state.yearKey
        ? fallbackCaption(state.yearKey, state.index)
        : photo.alt);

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

      <div class="best-moments-unlock" data-best-moments-unlock hidden>
        <span class="best-moments-unlock__icon" aria-hidden="true">${SPARKLE_ICON}</span>
        <div class="best-moments-unlock__copy">
          <p class="best-moments-unlock__eyebrow">${SITE_CONTENT.bestMoments.unlockEyebrow}</p>
          <p class="best-moments-unlock__body">${SITE_CONTENT.bestMoments.unlockBody}</p>
        </div>
        <button
          class="button best-moments-unlock__button"
          type="button"
          data-open-best-moments
        >
          ${SITE_CONTENT.bestMoments.unlockCta}
          <span class="button__icon" aria-hidden="true">→</span>
        </button>
      </div>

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
/*  Best Moments — unlockable reel + canvas Polaroid keepsake                 */
/* -------------------------------------------------------------------------- */

const SLIDE_HOLD_MS = 5500;
const SLIDE_FADE_MS = 700;

const KEEPSAKE = {
  width: 1200,
  margin: 64,
  headerHeight: 250,
  footerHeight: 170,
  cardWidth: 760,
  cardPadding: 26,
  captionHeight: 124,
  gap: 40,
};

const BEST_MOMENTS = {
  root: null,
  modal: null,
  dialog: null,
  stage: null,
  frames: null,
  progress: null,
  counter: null,
  year: null,
  text: null,
  live: null,
  finale: null,
  preview: null,
  previewWrap: null,
  save: null,
  saveLabel: null,
  replay: null,
  controls: null,
  toggle: null,
  slides: [],
  index: 0,
  playing: false,
  finaleShown: false,
  elapsed: 0,
  lastTimestamp: 0,
  frame: 0,
  leaves: [],
  keepsake: null,
  lastFocused: null,
  pageRegions: [],
};

function updateBestMomentsUnlock() {
  const unlocked = FAVORITES_SLIDESHOW_ENABLED && areAllYearsLiked();

  document.querySelectorAll("[data-best-moments-unlock]").forEach((panel) => {
    panel.hidden = !unlocked;
  });
}

function showBestMomentsUnlockToast() {
  const copy = SITE_CONTENT.bestMoments;
  showToast({
    title: copy.toastTitle,
    body: copy.toastBody,
    actionLabel: copy.toastAction,
    onAction: () => openBestMoments(),
  });
}

function slideFromFavorite(favorite) {
  return {
    year: favorite.year,
    src: favorite.src,
    caption: favorite.caption || favorite.alt || "",
    alt: favorite.alt || favorite.caption || `${favorite.year} memory`,
  };
}

function slideFromPhoto(yearKey, photo) {
  return {
    year: yearKey,
    src: photo.src,
    caption: photo.caption || photo.alt || "",
    alt: photo.alt || photo.caption || `${yearKey} memory`,
  };
}

/**
 * Normal mode: the five liked photos, 2022 → 2026.
 * Preview mode: whatever is liked, topped up with sample photos from 2022 so
 * the reel and the keepsake can be tested before 2023–2026 are populated.
 */
function buildBestMomentsSlides({ preview = false, orderedFavorites } = {}) {
  const liked = Array.isArray(orderedFavorites)
    ? orderedFavorites
    : getLikedPhotosInOrder();

  if (!preview && !areAllYearsLiked()) return [];

  if (!preview) return liked.map(slideFromFavorite);

  const slides = [];
  const seen = new Set();

  liked.forEach((favorite) => {
    if (seen.has(favorite.src)) return;
    seen.add(favorite.src);
    slides.push(slideFromFavorite(favorite));
  });

  const samples = photosForYearKey("2022");
  for (const photo of samples) {
    if (slides.length >= 5) break;
    if (seen.has(photo.src)) continue;
    seen.add(photo.src);
    slides.push(slideFromPhoto("2022", photo));
  }

  slides.sort((a, b) => Number(a.year) - Number(b.year));
  return slides.slice(0, 5);
}

function ensureBestMomentsModal() {
  if (BEST_MOMENTS.modal) return BEST_MOMENTS.modal;

  const root = document.querySelector("[data-best-moments-root]");
  if (!root) return null;

  const copy = SITE_CONTENT.bestMoments;

  root.innerHTML = `
    <div class="best-moments" data-best-moments hidden>
      <div class="best-moments__backdrop" data-bm-close aria-hidden="true"></div>
      <div
        class="best-moments__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="best-moments-title"
        tabindex="-1"
      >
        <div class="best-moments__topbar">
          <div class="best-moments__progress" data-bm-progress aria-hidden="true"></div>
          <p class="best-moments__counter" data-bm-counter aria-hidden="true"></p>
          <button
            class="best-moments__close"
            type="button"
            data-bm-close
            aria-label="${copy.closeLabel}"
          ><span aria-hidden="true">×</span></button>
        </div>

        <h2 class="visually-hidden" id="best-moments-title">${copy.title}</h2>
        <p class="visually-hidden" data-bm-live role="status" aria-live="polite"></p>

        <div class="best-moments__viewport">
          <div class="best-moments__stage" data-bm-stage>
            <div class="best-moments__frames" data-bm-frames></div>
            <div class="best-moments__caption">
              <p class="best-moments__year" data-bm-year></p>
              <p class="best-moments__text" data-bm-text></p>
            </div>
          </div>

          <div class="best-moments__finale" data-bm-finale hidden>
            <div class="best-moments__finale-copy">
              <p class="best-moments__finale-eyebrow">${copy.finaleEyebrow}</p>
              <h3 class="best-moments__finale-title">${copy.finaleTitle}</h3>
              <p class="best-moments__finale-body">${copy.finaleBody}</p>
            </div>

            <div class="best-moments__preview" data-bm-preview-wrap>
              <div class="best-moments__preview-loading" aria-hidden="true">
                <span class="best-moments__preview-shimmer"></span>
              </div>
              <img
                class="best-moments__preview-img"
                data-bm-preview
                alt="Preview of your Polaroid keepsake strip"
              />
            </div>

            <div class="best-moments__finale-actions">
              <button class="button best-moments__save" type="button" data-bm-save disabled>
                <span data-bm-save-label>${copy.preparingCta}</span>
                <span class="button__icon" aria-hidden="true">↓</span>
              </button>
              <button class="button best-moments__replay" type="button" data-bm-replay>
                ${copy.replayCta}
              </button>
            </div>
          </div>
        </div>

        <div class="best-moments__controls" data-bm-controls>
          <button
            class="best-moments__nav"
            type="button"
            data-bm-prev
            aria-label="${copy.previousLabel}"
          ><span aria-hidden="true">←</span></button>
          <button
            class="best-moments__toggle"
            type="button"
            data-bm-toggle
            aria-pressed="true"
            aria-label="${copy.playLabel}"
          ><span data-bm-toggle-label>Pause</span></button>
          <button
            class="best-moments__nav"
            type="button"
            data-bm-next
            aria-label="${copy.nextLabel}"
          ><span aria-hidden="true">→</span></button>
          <span class="best-moments__hint">Swipe or use ← →</span>
        </div>
      </div>
    </div>`;

  const modal = root.querySelector("[data-best-moments]");
  if (!modal) return null;

  BEST_MOMENTS.root = root;
  BEST_MOMENTS.modal = modal;
  BEST_MOMENTS.dialog = modal.querySelector(".best-moments__dialog");
  BEST_MOMENTS.stage = modal.querySelector("[data-bm-stage]");
  BEST_MOMENTS.frames = modal.querySelector("[data-bm-frames]");
  BEST_MOMENTS.progress = modal.querySelector("[data-bm-progress]");
  BEST_MOMENTS.counter = modal.querySelector("[data-bm-counter]");
  BEST_MOMENTS.year = modal.querySelector("[data-bm-year]");
  BEST_MOMENTS.text = modal.querySelector("[data-bm-text]");
  BEST_MOMENTS.live = modal.querySelector("[data-bm-live]");
  BEST_MOMENTS.finale = modal.querySelector("[data-bm-finale]");
  BEST_MOMENTS.preview = modal.querySelector("[data-bm-preview]");
  BEST_MOMENTS.previewWrap = modal.querySelector("[data-bm-preview-wrap]");
  BEST_MOMENTS.save = modal.querySelector("[data-bm-save]");
  BEST_MOMENTS.saveLabel = modal.querySelector("[data-bm-save-label]");
  BEST_MOMENTS.replay = modal.querySelector("[data-bm-replay]");
  BEST_MOMENTS.controls = modal.querySelector("[data-bm-controls]");
  BEST_MOMENTS.toggle = modal.querySelector("[data-bm-toggle]");

  modal.style.setProperty("--bm-slide-duration", `${SLIDE_HOLD_MS}ms`);
  bindBestMomentsControls();
  return BEST_MOMENTS.modal;
}

function isBestMomentsOpen() {
  return Boolean(BEST_MOMENTS.modal && !BEST_MOMENTS.modal.hidden);
}

function bestMomentsIsReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function openBestMoments(options = {}) {
  if (!ensureBestMomentsModal()) return;
  if (isBestMomentsOpen()) closeBestMoments();

  const preview =
    options.preview ??
    new URLSearchParams(window.location.search).get("previewSlideshow") === "1";

  const slides = buildBestMomentsSlides({
    preview,
    orderedFavorites: options.orderedFavorites,
  });

  if (slides.length === 0) {
    showToast({
      title: "No photos yet",
      body: "Add photos to assets/images/globes/2022/ and run the sync script, then try again.",
    });
    return;
  }

  const bm = BEST_MOMENTS;
  bm.slides = slides;
  bm.index = 0;
  bm.playing = true;
  bm.finaleShown = false;
  bm.elapsed = 0;
  bm.lastTimestamp = 0;
  bm.keepsake = null;
  bm.lastFocused =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;

  bm.pageRegions = [
    ...document.querySelectorAll("body > header, body > main, body > footer"),
  ];
  bm.pageRegions.forEach((region) => {
    region.inert = true;
  });

  bm.frames.replaceChildren(
    ...slides.map((slide, index) => {
      const figure = document.createElement("figure");
      figure.className = "best-moments__slide";
      figure.dataset.bmSlide = String(index);

      const image = document.createElement("img");
      image.className = "best-moments__img";
      image.src = slide.src;
      image.alt = slide.alt;
      image.decoding = "async";
      image.loading = index === 0 ? "eager" : "lazy";
      figure.appendChild(image);

      return figure;
    }),
  );

  bm.progress.replaceChildren(
    ...slides.map(() => {
      const segment = document.createElement("span");
      segment.className = "best-moments__progress-segment";
      const fill = document.createElement("span");
      fill.className = "best-moments__progress-fill";
      segment.appendChild(fill);
      return segment;
    }),
  );

  bm.modal.hidden = false;
  bm.modal.classList.remove("is-finale", "is-paused");
  bm.finale.hidden = true;
  bm.controls.hidden = false;
  if (bm.preview) {
    bm.preview.removeAttribute("src");
  }
  bm.previewWrap?.classList.add("is-loading");
  document.body.classList.add("is-slideshow-open");

  paintBestMoment(0, { restart: true });
  paintBestMomentsToggle();

  window.requestAnimationFrame(() => bm.dialog?.focus({ preventScroll: true }));
}

/** Opens the reel with whatever is liked, topped up with 2022 samples. */
function previewBestMoments() {
  openBestMoments({ preview: true });
}

function closeBestMoments() {
  const bm = BEST_MOMENTS;
  if (!bm.modal || bm.modal.hidden) return;

  window.cancelAnimationFrame(bm.frame);
  bm.frame = 0;
  bm.playing = false;
  bm.leaves.forEach((timer) => window.clearTimeout(timer));
  bm.leaves = [];

  bm.modal.hidden = true;
  bm.modal.classList.remove("is-finale", "is-paused");
  bm.finale.hidden = true;
  document.body.classList.remove("is-slideshow-open");

  if (bm.keepsake?.url) URL.revokeObjectURL(bm.keepsake.url);
  bm.keepsake = null;
  bm.preview?.removeAttribute("src");

  bm.frames.replaceChildren();
  bm.progress.replaceChildren();

  bm.pageRegions.forEach((region) => {
    region.inert = false;
  });
  bm.pageRegions = [];

  const target = bm.lastFocused;
  bm.lastFocused = null;
  if (target && document.contains(target)) target.focus({ preventScroll: true });
}

function paintBestMoment(index, { restart = false } = {}) {
  const bm = BEST_MOMENTS;
  const slide = bm.slides[index];
  if (!slide) {
    showBestMomentsFinale();
    return;
  }

  bm.index = index;
  const reduced = bestMomentsIsReducedMotion();

  bm.frames.querySelectorAll(".best-moments__slide").forEach((node, nodeIndex) => {
    const isCurrent = nodeIndex === index;

    if (isCurrent) {
      node.classList.remove("is-leaving");
      node.classList.add("is-active");
      return;
    }

    if (node.classList.contains("is-active")) {
      node.classList.remove("is-active");
      node.classList.add("is-leaving");
      const timer = window.setTimeout(() => {
        node.classList.remove("is-leaving");
      }, reduced ? 0 : SLIDE_FADE_MS + 30);
      bm.leaves.push(timer);
    }
  });

  const fills = bm.progress.querySelectorAll(".best-moments__progress-fill");
  fills.forEach((fill, fillIndex) => {
    fill.style.transform = `scaleX(${fillIndex < index ? 1 : 0})`;
  });

  if (bm.year) bm.year.textContent = slide.year;
  if (bm.text) bm.text.textContent = slide.caption || slide.alt || "";
  if (bm.counter) bm.counter.textContent = `${index + 1} / ${bm.slides.length}`;
  if (bm.live) {
    bm.live.textContent = `${index + 1} of ${bm.slides.length}. ${slide.year}. ${
      slide.caption || slide.alt || ""
    }`;
  }

  if (restart || bm.elapsed > 0) {
    bm.elapsed = 0;
    bm.lastTimestamp = 0;
  }

  window.cancelAnimationFrame(bm.frame);
  bm.frame = 0;

  if (bm.playing) {
    bm.lastTimestamp = performance.now();
    bm.frame = window.requestAnimationFrame(tickBestMoments);
  }
}

function tickBestMoments(timestamp) {
  const bm = BEST_MOMENTS;
  if (!bm.playing || bm.finaleShown || !isBestMomentsOpen()) return;

  if (!bm.lastTimestamp) bm.lastTimestamp = timestamp;
  const delta = Math.min(timestamp - bm.lastTimestamp, 120);
  bm.lastTimestamp = timestamp;
  bm.elapsed += delta;

  const progress = Math.min(bm.elapsed / SLIDE_HOLD_MS, 1);
  const fill = bm.progress.querySelectorAll(".best-moments__progress-fill")[
    bm.index
  ];
  if (fill) fill.style.transform = `scaleX(${progress})`;

  if (progress >= 1) {
    if (bm.index >= bm.slides.length - 1) {
      showBestMomentsFinale();
      return;
    }
    paintBestMoment(bm.index + 1);
    return;
  }

  bm.frame = window.requestAnimationFrame(tickBestMoments);
}

function paintBestMomentsToggle() {
  const bm = BEST_MOMENTS;
  if (!bm.toggle) return;

  bm.toggle.setAttribute("aria-pressed", String(bm.playing));
  bm.toggle.setAttribute(
    "aria-label",
    bm.playing
      ? SITE_CONTENT.bestMoments.playLabel
      : SITE_CONTENT.bestMoments.pauseLabel,
  );
  const label = bm.toggle.querySelector("[data-bm-toggle-label]");
  if (label) label.textContent = bm.playing ? "Pause" : "Play";
  bm.modal?.classList.toggle("is-paused", !bm.playing);
}

function toggleBestMomentsPlayback() {
  const bm = BEST_MOMENTS;
  if (bm.finaleShown || !isBestMomentsOpen()) return;

  bm.playing = !bm.playing;
  window.cancelAnimationFrame(bm.frame);
  bm.frame = 0;

  if (bm.playing) {
    bm.lastTimestamp = performance.now();
    bm.frame = window.requestAnimationFrame(tickBestMoments);
  }

  paintBestMomentsToggle();
}

function stepBestMoments(delta) {
  const bm = BEST_MOMENTS;
  if (bm.finaleShown || !isBestMomentsOpen()) return;

  if (delta > 0 && bm.index >= bm.slides.length - 1) {
    showBestMomentsFinale();
    return;
  }

  const target = Math.min(
    Math.max(bm.index + delta, 0),
    bm.slides.length - 1,
  );

  if (target === bm.index) {
    // Restart the current slide when stepping back past the first slide.
    bm.elapsed = 0;
    paintBestMoment(target, { restart: true });
    return;
  }

  paintBestMoment(target);
}

function showBestMomentsFinale() {
  const bm = BEST_MOMENTS;
  if (!bm.modal || bm.finaleShown) return;

  bm.finaleShown = true;
  bm.playing = false;
  window.cancelAnimationFrame(bm.frame);
  bm.frame = 0;

  const finalFill = bm.progress.querySelectorAll(".best-moments__progress-fill")[
    bm.slides.length - 1
  ];
  if (finalFill) finalFill.style.transform = "scaleX(1)";

  bm.modal.classList.add("is-finale");
  bm.finale.hidden = false;
  bm.controls.hidden = true;
  bm.previewWrap?.classList.add("is-loading");
  if (bm.save) bm.save.disabled = true;
  if (bm.saveLabel) {
    bm.saveLabel.textContent = SITE_CONTENT.bestMoments.preparingCta;
  }

  renderKeepsakeStrip(bm.slides)
    .then((result) => {
      if (!bm.finaleShown) {
        URL.revokeObjectURL(result.url);
        return;
      }

      bm.keepsake = result;
      if (bm.preview) bm.preview.src = result.url;
      bm.previewWrap?.classList.remove("is-loading");
      if (bm.save) bm.save.disabled = false;
      if (bm.saveLabel) {
        bm.saveLabel.textContent = SITE_CONTENT.bestMoments.saveCta;
      }
    })
    .catch(() => {
      bm.previewWrap?.classList.remove("is-loading");
      showToast({
        title: "Could not build the keepsake",
        body: "The preview is unavailable, but you can still replay the slideshow.",
      });
    });
}

function replayBestMoments() {
  const bm = BEST_MOMENTS;
  if (!bm.modal) return;

  if (bm.keepsake?.url) URL.revokeObjectURL(bm.keepsake.url);
  bm.keepsake = null;
  bm.preview?.removeAttribute("src");
  bm.previewWrap?.classList.add("is-loading");

  bm.finaleShown = false;
  bm.playing = true;
  bm.elapsed = 0;
  bm.modal.classList.remove("is-finale", "is-paused");
  bm.finale.hidden = true;
  bm.controls.hidden = false;
  paintBestMoment(0, { restart: true });
  paintBestMomentsToggle();
}

/* -------------------------------------------------------------------------- */
/*  Canvas keepsake strip                                                     */
/* -------------------------------------------------------------------------- */

function roundRect(ctx, x, y, width, height, radius) {
  if (typeof ctx.roundRect === "function") {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    return;
  }

  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function loadCanvasImage(src) {
  return new Promise((resolve) => {
    const image = new Image();
    image.decoding = "async";
    image.addEventListener("load", () => resolve(image), { once: true });
    image.addEventListener("error", () => resolve(null), { once: true });
    image.src = src;
  });
}

/** Exact CSS `object-fit: cover` centre crop — never stretch a photo. */
function drawImageCover(ctx, image, x, y, width, height) {
  const sourceWidth = image.naturalWidth || image.width;
  const sourceHeight = image.naturalHeight || image.height;
  if (!sourceWidth || !sourceHeight) return;

  const scale = Math.max(width / sourceWidth, height / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  const drawX = x + (width - drawWidth) / 2;
  const drawY = y + (height - drawHeight) / 2;

  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, width, height);
  ctx.clip();
  ctx.drawImage(image, drawX, drawY, drawWidth, drawHeight);
  ctx.restore();
}

function wrapCanvasText(ctx, value, maxWidth, maxLines) {
  const words = String(value || "").replace(/\s+/g, " ").trim().split(" ");
  if (words.length === 0) return [];

  const lines = [];
  let line = "";

  words.forEach((word) => {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      line = test;
      return;
    }

    if (line) lines.push(line);
    line = word;
  });

  if (line) lines.push(line);

  if (lines.length <= maxLines) return lines;

  const kept = lines.slice(0, maxLines);
  let last = kept[maxLines - 1];
  while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) {
    last = last.slice(0, -1);
  }
  kept[maxLines - 1] = `${last.trim()}…`;
  return kept;
}

function drawHearts(ctx, centerX, centerY, size) {
  ctx.save();
  ctx.fillStyle = "rgba(143, 36, 48, 0.82)";
  [-1, 0, 1].forEach((offset) => {
    const x = centerX + offset * size * 1.8;
    const y = centerY + (offset === 0 ? -size * 0.25 : size * 0.12);
    const s = size * (offset === 0 ? 1 : 0.72);
    ctx.beginPath();
    ctx.moveTo(x, y + s * 0.72);
    ctx.bezierCurveTo(
      x - s * 1.1,
      y - s * 0.15,
      x - s * 0.5,
      y - s * 0.85,
      x,
      y - s * 0.32,
    );
    ctx.bezierCurveTo(
      x + s * 0.5,
      y - s * 0.85,
      x + s * 1.1,
      y - s * 0.15,
      x,
      y + s * 0.72,
    );
    ctx.fill();
  });
  ctx.restore();
}

function drawKeepsake(canvas, slides, images) {
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D is unavailable.");

  const copy = SITE_CONTENT.bestMoments;
  const width = KEEPSAKE.width;
  const padding = KEEPSAKE.margin;
  const cardWidth = KEEPSAKE.cardWidth;
  const cardPadding = KEEPSAKE.cardPadding;
  const photoWidth = cardWidth - cardPadding * 2;
  const photoHeight = Math.round(photoWidth * 0.75);
  const cardHeight = cardPadding + photoHeight + KEEPSAKE.captionHeight + cardPadding;
  const cardCount = slides.length;
  const height =
    padding * 2 +
    KEEPSAKE.headerHeight +
    cardCount * (cardHeight + KEEPSAKE.gap) +
    KEEPSAKE.footerHeight;

  canvas.width = width;
  canvas.height = height;

  // Warm cream cardstock.
  const paper = ctx.createLinearGradient(0, 0, 0, height);
  paper.addColorStop(0, "#fdf8ef");
  paper.addColorStop(0.55, "#faf4e8");
  paper.addColorStop(1, "#f5ecdd");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, width, height);

  // Very soft gold wash behind the strip.
  const glow = ctx.createRadialGradient(
    width / 2,
    KEEPSAKE.headerHeight,
    40,
    width / 2,
    height / 2,
    height * 0.55,
  );
  glow.addColorStop(0, "rgba(200, 162, 83, 0.1)");
  glow.addColorStop(1, "rgba(200, 162, 83, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  // Gold hairline frames.
  ctx.strokeStyle = "rgba(200, 162, 83, 0.55)";
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 28, width - 56, height - 56);
  ctx.strokeStyle = "rgba(200, 162, 83, 0.24)";
  ctx.lineWidth = 1;
  ctx.strokeRect(38, 38, width - 76, height - 76);

  // Header.
  const centerX = width / 2;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";

  ctx.fillStyle = "rgba(143, 36, 48, 0.92)";
  ctx.font = '700 22px "Plus Jakarta Sans", "Inter", sans-serif';
  ctx.fillText(copy.keepsakeHeader, centerX, padding + 38);

  ctx.fillStyle = "#1b3b2b";
  ctx.font = '700 68px "Playfair Display", Georgia, serif';
  ctx.fillText(copy.title, centerX, padding + 118);

  ctx.strokeStyle = "rgba(200, 162, 83, 0.5)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(centerX - 130, padding + 168);
  ctx.lineTo(centerX + 130, padding + 168);
  ctx.stroke();

  ctx.fillStyle = "rgba(200, 162, 83, 0.9)";
  ctx.beginPath();
  ctx.arc(centerX, padding + 168, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Polaroid cards, chronological order.
  let cursorY = padding + KEEPSAKE.headerHeight;
  const cardX = (width - cardWidth) / 2;

  slides.forEach((slide, index) => {
    const angle = index % 2 === 0 ? -0.0042 : 0.0038;
    const centerY = cursorY + cardHeight / 2;

    ctx.save();
    ctx.translate(centerX, centerY);
    ctx.rotate(angle);
    ctx.translate(-centerX, -centerY);

    // Card + cast shadow.
    ctx.save();
    ctx.shadowColor = "rgba(27, 59, 43, 0.16)";
    ctx.shadowBlur = 34;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = "#fffdf8";
    roundRect(ctx, cardX, cursorY, cardWidth, cardHeight, 10);
    ctx.fill();
    ctx.restore();

    ctx.strokeStyle = "rgba(200, 162, 83, 0.62)";
    ctx.lineWidth = 2;
    roundRect(ctx, cardX, cursorY, cardWidth, cardHeight, 10);
    ctx.stroke();

    // Photo.
    const photoX = cardX + cardPadding;
    const photoY = cursorY + cardPadding;
    ctx.fillStyle = "#efe6d6";
    ctx.fillRect(photoX, photoY, photoWidth, photoHeight);

    const image = images[index];
    if (image) {
      drawImageCover(ctx, image, photoX, photoY, photoWidth, photoHeight);
    } else {
      ctx.fillStyle = "rgba(102, 114, 103, 0.55)";
      ctx.font = '500 26px "Plus Jakarta Sans", "Inter", sans-serif';
      ctx.fillText("Photo coming soon", photoX + photoWidth / 2, photoY + photoHeight / 2);
    }

    ctx.strokeStyle = "rgba(27, 59, 43, 0.14)";
    ctx.lineWidth = 1;
    ctx.strokeRect(photoX + 0.5, photoY + 0.5, photoWidth - 1, photoHeight - 1);

    // Year + wrapped caption inside the Polaroid frame.
    const yearY = photoY + photoHeight + 34;
    ctx.fillStyle = "#8f2430";
    ctx.font = '700 22px "Plus Jakarta Sans", "Inter", sans-serif';
    ctx.fillText(String(slide.year), centerX, yearY);

    const caption = slide.caption || slide.alt || `A ${slide.year} memory`;
    ctx.fillStyle = "#35473b";
    ctx.font = '500 30px "Plus Jakarta Sans", "Inter", sans-serif';
    const lines = wrapCanvasText(ctx, caption, photoWidth - 24, 2);
    lines.forEach((line, lineIndex) => {
      ctx.fillText(line, centerX, yearY + 42 + lineIndex * 38);
    });

    ctx.restore();
    cursorY += cardHeight + KEEPSAKE.gap;
  });

  // Footer.
  const footerY = height - padding - KEEPSAKE.footerHeight;

  ctx.strokeStyle = "rgba(200, 162, 83, 0.45)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(centerX - 170, footerY + 6);
  ctx.lineTo(centerX + 170, footerY + 6);
  ctx.stroke();

  drawHearts(ctx, centerX, footerY + 42, 9);

  ctx.fillStyle = "#8f2430";
  ctx.font = '600 62px "Caveat", "Segoe Print", cursive';
  ctx.fillText(copy.keepsakeFooter, centerX, footerY + 108);

  ctx.fillStyle = "rgba(102, 114, 103, 0.92)";
  ctx.font = '600 18px "Plus Jakarta Sans", "Inter", sans-serif';
  ctx.fillText(
    copy.keepsakeSignature.toUpperCase(),
    centerX,
    footerY + 140,
  );
}

function canvasToPngBlob(canvas) {
  return new Promise((resolve, reject) => {
    try {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error("Canvas export returned an empty blob."));
      }, "image/png");
    } catch (error) {
      reject(error);
    }
  });
}

async function renderKeepsakeStrip(slides) {
  if (document.fonts?.ready) {
    try {
      // Never let a slow web-font request block the keepsake: fallback fonts
      // still produce a valid PNG.
      await Promise.race([
        document.fonts.ready,
        new Promise((resolve) => window.setTimeout(resolve, 900)),
      ]);
    } catch {
      // Fallback fonts still render a valid strip.
    }
  }

  const images = await Promise.all(slides.map((slide) => loadCanvasImage(slide.src)));
  const canvas = document.createElement("canvas");
  drawKeepsake(canvas, slides, images);
  const blob = await canvasToPngBlob(canvas);
  const url = URL.createObjectURL(blob);
  return { canvas, blob, url };
}

function keepsakeFileName() {
  return "our-christmas-keepsake-2026.png";
}

async function saveBestMomentsKeepsake() {
  const bm = BEST_MOMENTS;
  const blob = bm.keepsake?.blob;
  if (!blob) return;

  const fileName = keepsakeFileName();
  const title = "Our Christmas Keepsake 2026";

  try {
    if (typeof File === "function" && navigator.canShare) {
      const file = new File([blob], fileName, { type: "image/png" });
      if (navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title });
          return;
        } catch (error) {
          if (error && error.name === "AbortError") return;
          // Any other share failure falls through to a normal download.
        }
      }
    }
  } catch {
    // `canShare` can throw on older browsers; the download path still works.
  }

  try {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1500);
  } catch {
    showToast({
      title: "Keepsake is still here",
      body: "Long-press the preview image and choose Save to Photos.",
    });
  }
}

function bindBestMomentsControls() {
  const bm = BEST_MOMENTS;
  const modal = bm.modal;
  if (!modal) return;

  modal.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;

    if (target.closest("[data-bm-close]")) {
      closeBestMoments();
      return;
    }
    if (target.closest("[data-bm-prev]")) {
      stepBestMoments(-1);
      return;
    }
    if (target.closest("[data-bm-next]")) {
      stepBestMoments(1);
      return;
    }
    if (target.closest("[data-bm-toggle]")) {
      toggleBestMomentsPlayback();
      return;
    }
    if (target.closest("[data-bm-replay]")) {
      replayBestMoments();
      return;
    }
    if (target.closest("[data-bm-save]")) {
      saveBestMomentsKeepsake();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (!isBestMomentsOpen()) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeBestMoments();
      return;
    }
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBestMoments(-1);
      return;
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBestMoments(1);
      return;
    }
    if (event.key === " " || event.key === "Spacebar") {
      if (event.target instanceof HTMLButtonElement) return;
      event.preventDefault();
      toggleBestMomentsPlayback();
      return;
    }
    if (event.key !== "Tab") return;

    const focusable = [
      ...bm.dialog.querySelectorAll("button:not([disabled]):not([hidden])"),
    ].filter((element) => element.getClientRects().length > 0);
    if (focusable.length === 0) {
      event.preventDefault();
      bm.dialog.focus();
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

  // Horizontal swipe on the photo stage.
  let startX = 0;
  let startY = 0;
  let tracking = false;

  bm.stage?.addEventListener(
    "pointerdown",
    (event) => {
      if (event.pointerType === "mouse") return;
      tracking = true;
      startX = event.clientX;
      startY = event.clientY;
    },
    { passive: true },
  );

  bm.stage?.addEventListener(
    "pointerup",
    (event) => {
      if (!tracking) return;
      tracking = false;

      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;
      if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.4) {
        return;
      }

      stepBestMoments(deltaX < 0 ? 1 : -1);
    },
    { passive: true },
  );

  bm.stage?.addEventListener("pointercancel", () => {
    tracking = false;
  });

  document.addEventListener("visibilitychange", () => {
    if (!isBestMomentsOpen() || !BEST_MOMENTS.playing) return;
    if (document.hidden) {
      BEST_MOMENTS.playing = false;
      window.cancelAnimationFrame(BEST_MOMENTS.frame);
      BEST_MOMENTS.frame = 0;
      paintBestMomentsToggle();
    }
  });
}

function setupBestMoments() {
  ensureBestMomentsModal();
  updateBestMomentsUnlock();

  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (!target.closest("[data-open-best-moments]")) return;

    event.preventDefault();
    openBestMoments();
  });

  window.previewBestMomentsSlideshow = previewBestMoments;
  window.ChristmasBestMoments = {
    open: openBestMoments,
    preview: previewBestMoments,
    close: closeBestMoments,
  };

  const preview = new URLSearchParams(window.location.search).get(
    "previewSlideshow",
  );
  if (preview === "1") {
    window.setTimeout(() => openBestMoments({ preview: true }), 320);
  }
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
  setupMusic();
  renderUnwrap();
  renderHero();
  renderJourney();
  renderLetter();
  renderFooter();
  setupLetterModal();
  setupPhotoLightbox();
  setupBestMoments();
  setupFavorites();
  setupSnowfall();
}

init();
