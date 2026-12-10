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
      "Welcome to your digital Christmas space. This is a simple wireframe right now—a blank canvas I built for you to celebrate our six years together.",
    photo: {
      src: "", // Add path e.g. "assets/images/hero.jpg" when ready
      alt: "Our favorite photo together",
      placeholderLabel: "OUR FAVORITE PHOTO TOGETHER (1200 x 500)",
    },
  },
  journey: {
    title: "OUR SIX YEAR JOURNEY (2020 – 2026)",
    summaryPlaceholder:
      "Placeholder for photos, memories, inside jokes, and milestones from each of our six years together",
    years: [
      {
        id: "year-1",
        label: "Year 1 • 2020",
        title: "How It Started",
        memories: [],
        photos: [],
      },
      {
        id: "year-2",
        label: "Year 2 • 2021",
        title: "Growing Together",
        memories: [],
        photos: [],
      },
      {
        id: "year-3",
        label: "Year 3 • 2022",
        title: "Adventures & Milestones",
        memories: [],
        photos: [],
      },
      {
        id: "year-4",
        label: "Year 4 • 2023",
        title: "Favorite Moments",
        memories: [],
        photos: [],
      },
      {
        id: "year-5",
        label: "Year 5 • 2024",
        title: "Building Memories",
        memories: [],
        photos: [],
      },
      {
        id: "year-6",
        label: "Year 6 • 2025/2026",
        title: "Here & Now",
        memories: [],
        photos: [],
      },
    ],
  },
  letter: {
    title: "A PERSONAL LETTER FROM ME",
    preview:
      "Placeholder for a heartfelt Christmas message celebrating our six-year journey together...",
    paragraphs: [
      "Write your full letter paragraphs here in js/content.js whenever you're ready.",
    ],
    signature: "Love always,",
  },
  footer:
    "Made with love • Merry Christmas 2026 • Work in Progress (adding more very soon!)",
};
