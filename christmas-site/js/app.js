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
    <path
      d="M4 8.75A1.75 1.75 0 0 1 5.75 7h1.4l1-1.45A1.75 1.75 0 0 1 9.6 4.8h4.8a1.75 1.75 0 0 1 1.45.75l1 1.45h1.4A1.75 1.75 0 0 1 20 8.75v7.5A1.75 1.75 0 0 1 18.25 18H5.75A1.75 1.75 0 0 1 4 16.25z"
    />
    <circle cx="12" cy="12.25" r="3.1" />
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
        <span class="brand__icon" aria-hidden="true">${SPARKLE_ICON}</span>
        <span class="brand__text">${SITE_CONTENT.brand}</span>
      </a>

      <nav class="site-nav" aria-label="Primary">
        <a class="site-nav__link" href="#home">Home</a>
        <span class="site-nav__dot" aria-hidden="true">•</span>
        <a class="site-nav__link" href="#journey">Our Six Year Journey</a>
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

  if (!photo.src) return;

  const img = new Image();
  img.className = "hero__photo-img";
  img.alt = photo.alt ?? "";
  img.decoding = "async";

  img.addEventListener("load", () => {
    mount.replaceChildren(img);
    mount.dataset.photoState = "loaded";
  });

  img.addEventListener("error", () => {
    mount.dataset.photoState = "placeholder";
  });

  mount.dataset.photoState = "loading";
  img.src = photo.src;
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
      <div class="hero__photo" data-hero-photo></div>
    </div>`;

  renderHeroPhoto(photo);
}

/* -------------------------------------------------------------------------- */
/*  Six-year journey                                                          */
/* -------------------------------------------------------------------------- */

const JOURNEY_STATE = {
  activeYearId: null,
  fullView: false,
};

function yearShortLabel(year) {
  return year.label.split("•").pop().trim();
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

function yearPhotosMarkup(year) {
  if (!year.photos || year.photos.length === 0) return "";

  return `
    <div class="year-detail__photos">
      ${year.photos
        .map(
          (src) =>
            `<img class="year-detail__photo" src="${src}" alt="${year.title} photo" loading="lazy" />`,
        )
        .join("")}
    </div>`;
}

function yearDetailMarkup(year) {
  return `
    <article class="year-detail">
      <p class="year-detail__label">${year.label}</p>
      <h3 class="year-detail__title">${year.title}</h3>
      ${yearMemoriesMarkup(year)}
      ${yearPhotosMarkup(year)}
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
          >${year.label}</button>`,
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
        aria-label="Full six year timeline"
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

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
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

  const { title, preview, paragraphs, signature } = SITE_CONTENT.letter;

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
      <span class="letter-card__icon" aria-hidden="true">${LETTER_ICON}</span>
      <h2 class="letter-card__title" id="letter-title">${title}</h2>
      <p class="letter-card__preview">${preview}</p>
      <span class="letter-card__cta" aria-hidden="true">
        Read the full letter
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
        <div class="letter-modal__header">
          <span class="letter-modal__icon" aria-hidden="true">${LETTER_ICON}</span>
          <h2 class="letter-modal__title" id="letter-modal-title">${title}</h2>
          <button
            class="letter-modal__close"
            type="button"
            data-letter-close
            aria-label="Close letter"
          >
            <span aria-hidden="true">×</span>
          </button>
        </div>

        <div class="letter-modal__body" id="letter-modal-body">
          ${paragraphs.map((paragraph) => `<p>${paragraph}</p>`).join("")}
          <p class="letter-modal__signature">${signature}</p>
        </div>
      </div>
    </div>`;
}

function setupLetterModal() {
  const modal = document.querySelector("[data-letter-modal]");
  const dialog = modal?.querySelector(".letter-modal__dialog");
  if (!modal || !dialog) return;

  const triggers = [...document.querySelectorAll("[data-open-letter]")];
  const closeControls = [...modal.querySelectorAll("[data-letter-close]")];
  const pageRegions = [...document.querySelectorAll("body > header, body > main, body > footer")];
  let lastFocused = null;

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
    lastFocused = trigger instanceof HTMLElement ? trigger : document.activeElement;
    pageRegions.forEach((region) => {
      region.inert = true;
    });
    modal.hidden = false;
    document.body.classList.add("is-modal-open");

    const letterBody = modal.querySelector(".letter-modal__body");
    if (letterBody) letterBody.scrollTop = 0;

    const closeButton = modal.querySelector(".letter-modal__close");
    (closeButton ?? dialog).focus();
  }

  function closeModal() {
    if (!isOpen()) return;

    modal.hidden = true;
    document.body.classList.remove("is-modal-open");
    pageRegions.forEach((region) => {
      region.inert = false;
    });

    const target = lastFocused;
    lastFocused = null;
    if (target && document.contains(target) && typeof target.focus === "function") {
      target.focus();
    }
  }

  triggers.forEach((trigger) => {
    trigger.addEventListener("click", (event) => {
      const href = trigger.getAttribute("href");

      if (href && href.startsWith("#")) {
        const target = document.querySelector(href);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: "auto", block: "start" });
        }
      }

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
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

function renderFooter() {
  const footer = document.querySelector("[data-site-footer]");
  if (!footer) return;

  footer.innerHTML = `
    <div class="site-footer__inner">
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
}

init();
