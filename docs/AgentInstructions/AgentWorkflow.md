# Christmas Gift Website — AI Agent Build Workflow

## Agent Context & Architecture Rules

**Role:** Senior Frontend Engineer. Build a minimal, warm, responsive Christmas gift landing page based on the attached wireframe.

**Core Principle — Content/Code Separation:** This site is an ongoing gift that the owner will continue expanding with new photos, memories, and pages. Never hardcode memories, dates, photo paths, or letter paragraphs inside HTML templates. Store all editable content in a single structured `js/content.js` file so future updates only require editing one file.

**Stack:**

- Vanilla HTML5, Modern CSS3 (CSS Grid/Flexbox + Custom Properties), and ES6 JavaScript (zero build tools required; deploys directly to GitHub Pages, Netlify, or Vercel). _(Switch to Vite + React only if explicitly requested.)_

**Execution Rule:**

- Complete **one phase at a time**.
- After completing each phase, summarize what was created and verify it against that phase's **Acceptance Criteria** before moving to the next phase.

---

## Design Tokens & Visual Spec

| Element                   | Specification                                                                                                                                                                                                                       |
| ------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Canvas Background**     | Warm paper off-white (`#F6F6F2`) overlaid with a subtle architectural grid (`1px` lines in `rgba(53, 74, 59, 0.07)` at `48px` intervals)                                                                                            |
| **Primary Ink**           | Deep charcoal (`#1A1D1A`) for headings; soft charcoal (`#333834`) for body copy                                                                                                                                                     |
| **Border & Accent Color** | Muted forest green (`#4A5D4E`) for `1.25px` hairline borders, cards, buttons, and timeline connectors                                                                                                                               |
| **Warm Festive Accents**  | Subtle holiday touches only in small icons/badges (muted gold `#D4A853` for sparkles, soft crimson `#B84A4A` for heart/letter accents)                                                                                              |
| **Typography**            | Geometric bold sans-serif for display headings (e.g., `Plus Jakarta Sans` or `Inter`, weight `800`, uppercase for main headline); clean sans-serif for UI/body; optional warm serif (e.g., `Lora`) inside the personal letter modal |
| **Corner Radius**         | `10px` on section cards and photo container; `6px` on buttons and timeline pills                                                                                                                                                    |
| **Max Content Width**     | `1080px` centered with generous whitespace (`32px–48px` vertical section spacing)                                                                                                                                                   |

---

## Phase 1: Project Scaffolding & Data Schema

**Goal:** Set up a clean directory structure and define the editable data file that powers the entire page.

### Instructions

1. Create the following directory structure:

```text
/
├── index.html
├── README.md
├── assets/
│   └── images/          # Drop real photos here later
├── css/
│   ├── tokens.css       # Colors, fonts, spacing, grid background
│   ├── layout.css       # Header, main container, footer, breakpoints
│   └── components.css   # Hero, timeline cards, letter card, modal
└── js/
    ├── content.js       # ALL editable text, photos, years, and letter copy
    └── app.js           # Renders data & handles interactivity
```

2. Create `js/content.js` using this structure:

```javascript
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
```

### Acceptance Criteria

- [ ] All folders and starter files exist with zero broken imports.
- [ ] `css/tokens.css` renders the warm off-white grid background across the full viewport.

---

## Phase 2: Header Navigation & Footer Shell

**Goal:** Implement the minimal page chrome matching the wireframe.

### Instructions

1. Set `<title>Merry Christmas, My Love!</title>` and include a minimal SVG Christmas tree favicon.
2. Build `<header>` with a full-width bottom hairline border (`1.25px solid var(--border)`):
   - **Left:** Sparkle icon + bold uppercase `OUR CHRISTMAS` linking to `#home`.
   - **Right:** Exactly two navigation items separated by a dot (`•`): `Home` (`#home`) and `Our Six Year Journey` (`#journey`). Do not add extra nav links or search bars.
3. Build `<footer>` with a top hairline border and centered muted text pulled from `SITE_CONTENT.footer`.
4. Enable `scroll-behavior: smooth` and apply `scroll-margin-top` to anchor sections so scrolling never clips section headings.

### Acceptance Criteria

- [ ] Header contains only the brand mark and the two links (`Home` and `Our Six Year Journey`).
- [ ] Layout stays on one horizontal row on desktop and wraps cleanly on mobile (`375px` width) with no horizontal overflow.

---

## Phase 3: Hero Section & Smart Photo Placeholder

**Goal:** Build the two-column landing hero with a clean wireframe fallback until real photos are added.

### Instructions

1. Create a responsive 2-column CSS Grid (`1fr 1.15fr` on desktop, stacked single column below `820px`):
   - **Left Column:**
     - Display `<h1>` (`MERRY CHRISTMAS, MY LOVE!`) with tight tracking and line-height (`1.05`).
     - Intro paragraph pulled from `SITE_CONTENT.hero.intro`.
     - Button group containing two outlined rounded buttons:
       - `Explore Our Journey ↓` (scrolls smoothly to `#journey`).
       - `Open Christmas Letter` (scrolls to `#letter` and opens the letter modal).
   - **Right Column:**
     - Landscape container (`aspect-ratio: 12 / 5` or `16 / 9`, rounded border).
     - **Smart Rendering Logic:** If `hero.photo.src` is populated and loads cleanly, render the `<img>` with `object-fit: cover`. If empty or missing, render the minimalist wireframe placeholder box (subtle diagonal corner lines, camera icon, and centered label).

### Acceptance Criteria

- [ ] Both buttons have smooth hover and `:focus-visible` states.
- [ ] Empty `hero.photo.src` displays the styled wireframe placeholder; adding a valid image path immediately displays the cropped photo.

---

## Phase 4: Interactive "Our Six Year Journey (2020 – 2026)" Section

**Goal:** Match the minimalist horizontal timeline card while making every year interactive and expandable.

### Instructions

1. Build the full-width rounded card container (`id="journey"`) with header icon and `OUR SIX YEAR JOURNEY (2020 – 2026)`.
2. Render the 6 year nodes (`Year 1 • 2020` through `Year 6 • 2025/2026`) in a horizontal row connected by thin hairline segments between pills.
   - Below `768px`, switch cleanly to a 2-column grid or vertical connected timeline so labels never clip.
3. Add click interactivity to each year node:
   - Clicking a year highlights it as active and expands a detail panel inside the card showing that year's `title`, `memories` list, and `photos` gallery.
   - If a year's `memories` array is empty, render a warm placeholder note (e.g., _"Memories for 2020 coming soon..."_).
4. Keep the bottom row of the card with the summary placeholder on the left and a `View Timeline →` toggle button on the right (toggles an expanded full-timeline view of all six years).

### Acceptance Criteria

- [ ] Initial collapsed state visually matches the minimalist wireframe layout.
- [ ] Adding a memory string or photo path to any year in `js/content.js` populates that year's panel automatically without modifying HTML.

---

## Phase 5: Personal Letter Section & Reader Modal

**Goal:** Build the personal Christmas note block and connect it to the hero CTA.

### Instructions

1. Build the full-width rounded card container (`id="letter"`) featuring the love-letter icon, `A PERSONAL LETTER FROM ME` heading, and preview copy from `SITE_CONTENT.letter`.
2. Build an accessible **Letter Modal** matching the warm paper and forest-green aesthetic, triggered by either the hero's `Open Christmas Letter` button or clicking the letter card:
   - Renders `letter.paragraphs` with comfortable reading measure (`max-width: 60ch`) and `letter.signature`.
   - Closes via an `×` button, clicking the backdrop, or pressing `Escape`.
   - Locks background scroll while open and restores keyboard focus to the trigger element on close.

### Acceptance Criteria

- [ ] Both the inline card and full letter modal pull directly from `js/content.js`.
- [ ] Full keyboard navigation (`Tab`, `Enter`, `Escape`) works cleanly without trapping focus.

---

## Phase 6: Polish, QA & Future-Proofing Documentation

**Goal:** Refine responsiveness and accessibility, and document how to add content later.

### Instructions

1. **Subtle Polish:**
   - Add gentle entrance animations (`opacity` + slight `translateY`) wrapped in `@media (prefers-reduced-motion: no-preference)`.
   - Ensure all interactive elements have clear `:focus-visible` outlines and accessible `aria-label` / `aria-expanded` attributes.
2. **Cross-Viewport QA:**
   - Test at `375px` (mobile), `768px` (tablet), and `1280px` (desktop) with zero horizontal scrollbars.
   - Verify zero console errors when served locally (e.g., `npx serve` or Live Server).
3. **Write `README.md`:**
   - Step-by-step instructions for dropping photos into `assets/images/` and linking them in `js/content.js`.
   - Instructions for adding memories, editing the Christmas letter, or adding future sections.
   - Quick 3-step guide to deploy free on GitHub Pages or Netlify Drop so the link (or a printed QR code) can be shared as part of the gift.

### Acceptance Criteria

- [ ] Passes responsive layout check across mobile, tablet, and desktop with zero console errors.
- [ ] `README.md` clearly documents how a non-technical owner can update photos, memories, and letter text in under 2 minutes.
