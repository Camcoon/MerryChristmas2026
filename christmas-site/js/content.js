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
