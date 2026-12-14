/**
 * SINGLE SOURCE OF TRUTH for all editable site content.
 *
 * To update the site, edit the values below only — never the HTML/CSS/JS.
 * Add photo paths such as "assets/images/hero.jpg" once images are in place.
 */

export const SITE_CONTENT = {
  brand: "OUR CHRISTMAS",
  hero: {
    headline: "MERRY CHRISTMAS, MY LOVE!",
    intro:
      "Welcome to your digital Christmas space. This is a simple wireframe right now—a blank canvas I built for you to celebrate our journey together.",
    photo: {
      // Drop a photo into assets/images/hero/ instead — the first image there
      // is used automatically. Set src here only to override that.
      src: "",
      alt: "Our favorite photo together",
      placeholderLabel: "OUR FAVORITE PHOTO TOGETHER (1200 x 500)",
    },
  },
  // ---------------------------------------------------------------------------
  // GIFT COVER — the opaque "Tap to Unwrap" curtain shown on a fresh visit.
  // Everything visible on the cover comes from here.
  // ---------------------------------------------------------------------------
  unwrap: {
    eyebrow: "A Christmas Surprise",
    title: "Tap to Unwrap Your Gift",
    subtitle: "Before you open the real gift…",
    hint: "Turn your sound on for the full experience.",
    primaryCta: "Unwrap Gift",
    secondaryCta: "Open quietly",
    // Shown instead of the secondaryCta when at least one track is in
    // assets/audio/. Keeps music genuinely opt-in.
    musicOptOut: "Open without music",
    tag: "FOR YOU",
    sealMonogram: "♥",
  },
  music: {
    onLabel: "Music: On",
    offLabel: "Music: Off",
    playLabel: "Turn music on",
    pauseLabel: "Turn music off",
  },
  bestMoments: {
    title: "Our Best Moments",
    counterLabel: "A look back",
    unlockEyebrow: "All five favorites chosen",
    unlockBody: "Five years, one little reel — made just for you.",
    unlockCta: "Watch Our Best Moments",
    toastTitle: "Your Best Moments are ready",
    toastBody: "All five years have a favorite. Watch the reel, then save the keepsake.",
    toastAction: "Watch now",
    finaleEyebrow: "One last gift",
    finaleTitle: "Our Keepsake",
    finaleBody:
      "A Polaroid strip of every favorite year, stitched together and ready to keep.",
    saveCta: "Save Our Keepsake",
    preparingCta: "Preparing keepsake…",
    replayCta: "Replay Slideshow",
    closeLabel: "Close slideshow",
    playLabel: "Pause slideshow",
    pauseLabel: "Play slideshow",
    previousLabel: "Previous moment",
    nextLabel: "Next moment",
    keepsakeHeader: "OUR JOURNEY • 2022 – 2026",
    keepsakeFooter: "Merry Christmas 2026",
    keepsakeSignature: "with all my love",
  },
  journey: {
    title: "OUR JOURNEY (2022 – 2026)",
    summaryPlaceholder:
      "Placeholder for photos, memories, inside jokes, and milestones from 2022 through 2026",
    years: [
      {
        id: "year-1",
        label: "2022",
        globeYear: "2022",
        title: "Adventures & Milestones",
        memories: [],
        photos: [],
      },
      {
        id: "year-2",
        label: "2023",
        globeYear: "2023",
        title: "Favorite Moments",
        memories: [],
        photos: [],
      },
      {
        id: "year-3",
        label: "2024",
        globeYear: "2024",
        title: "Building Memories",
        memories: [],
        photos: [],
      },
      {
        id: "year-4",
        label: "2025",
        globeYear: "2025",
        title: "Growing Together",
        memories: [],
        photos: [],
      },
      {
        id: "year-5",
        label: "2026",
        globeYear: "2026",
        title: "Here & Now",
        memories: [],
        photos: [],
      },
    ],
  },
  // ---------------------------------------------------------------------------
  // PHOTO CAPTIONS — edit these freely, they are never auto-generated.
  //
  // Key   = the exact filename inside assets/images/globes/<year>/ (matching is
  //         case-insensitive, so .JPG and .jpg both work).
  // Value = the caption shown under that photo and inside the enlarged view.
  //
  // Any photo without an entry (or with a blank one) automatically shows
  // "YYYY Memory #N — caption coming soon", so new years are never uncaptioned.
  //
  // After adding a photo, add a line for it here. Re-running
  // `node christmas-site/scripts/sync-globe-images.js` never touches this object.
  // ---------------------------------------------------------------------------
  photoCaptions: {
    2022: {
      "photo1-2022.jpg": "2022 Memory #1 — caption coming soon",
      "photo2-2022.jpg": "2022 Memory #2 — caption coming soon",
      "photo3-2022.jpg": "2022 Memory #3 — caption coming soon",
      "photo4-2022.jpg": "2022 Memory #4 — caption coming soon",
      "photo5-2022.jpg": "2022 Memory #5 — caption coming soon",
      "photo6-2022.jpg": "2022 Memory #6 — caption coming soon",
    },
    2023: {
      "photo1-2023.jpg": "2023 Memory #1 — caption coming soon",
      "photo2-2023.jpg": "2023 Memory #2 — caption coming soon",
      "photo3-2023.jpg": "2023 Memory #3 — caption coming soon",
      "photo4-2023.jpg": "2023 Memory #4 — caption coming soon",
      "photo5-2023.jpg": "2023 Memory #5 — caption coming soon",
    },
  },
  photoFocus: {
    // Optional per-file object-position overrides, for example:
    // 2023: { "photo1-2023.jpg": "50% 20%" },
  },
  photoFit: {
    2022: {
      "photo1-2022.jpg": "contain",
      "photo5-2022.jpg": "contain",
    },
  },
  letter: {
    title: "A PERSONAL LETTER FROM ME",
    preview:
      "Placeholder for a heartfelt Christmas message celebrating our journey together...",
    greeting: "My dearest love,",
    paragraphs: [
      "Write your full letter paragraphs here in js/content.js whenever you're ready.",
    ],
    signature: "Love always,",
  },
  footer: "With all my love — Merry Christmas 2026",
};
