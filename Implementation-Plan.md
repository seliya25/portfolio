# Implementation Plan — React Frontend

This document maps UI components to the existing data access layer (DAL) located at [src/data/data-access/access.data.ts](src/data/data-access/access.data.ts). It lists every component needed for the frontend and the exact DAL method each component must call. Do not implement code yet — this is a specification for the implementation phase.

## DAL Summary
- `getProfile()` — returns `{ name, title, bio, profileImage[] }`
- `getNavLinks()` — returns `{ links: string[], refs: string[] }` (nav labels and section refs)
- `getSocialLinks()` — returns `{ name[], path[], link[] }` (social platform names, icon paths, urls)
- `getSkills()` — returns `{ languages[], frameworks[], tools[], lnIcons[], framIcons[], toolIcons[] }`
- `getProjects()` — returns `Project[]` where `Project = { title, description, images[], tools[] }`
- `getCV()` — returns `{ icon, file }` (download icon and file path)

## Top-level pages / sections
Note: Each section component should call its DAL function at the section top-level and pass the returned data to its child/presentational components.

- **Home / Main Page** (file: `src/app.tsx` or a dedicated `src/pages/Home.tsx`)
  - Orchestrates page layout and renders: `NavBar`, `LandingSection`, `SkillsSection`, `ProjectsSection`, `Footer`.
  - Does not call DAL directly (each section fetches its own data). Optional: centralize DAL calls in a `DataProvider` if desired.

### 1) Navigation / Header
- `NavBar` (`src/shared/components/NavBar.tsx`)
  - Calls: `getNavLinks()`
  - Uses: `links` (labels) and `refs` (section anchor refs)
  - Responsibilities: render top navigation, highlight active link, provide click handlers to scroll to section refs.

- `CVDownload` (`src/shared/components/CVDownload.tsx`)
  - Calls: `getCV()`
  - Uses: `icon`, `file`
  - Responsibilities: show a resume/download button; download or open `file` on click.

### 2) Landing
- `LandingSection` (`src/features/LandingSection.tsx`) — existing `LandingSection` maps here
  - Calls: `getProfile()`
  - Uses: `name`, `title`, `bio`, `profileImage[]`
  - Child / presentational components:
    - `ProfileImageCarousel` (`src/features/ProfileImageCarousel.tsx`) — receives `profileImage[]` and renders a Swiper (or carousel).
    - `ProfileBIO` (`src/features/ProfileBIO.tsx`) — receives `name`, `title`, `bio` and renders textual content.

### 3) Skills
- `SkillsSection` (`src/features/SkillsSection.tsx`)
  - Calls: `getSkills()`
  - Uses: `languages[]`, `frameworks[]`, `tools[]`, `lnIcons[]`, `framIcons[]`, `toolIcons[]`
  - Child components:
    - `SkillCategory` (`src/features/SkillCategory.tsx`) — generic list renderer for a category (label + items + icons).
    - `SkillItem` — small presentational unit rendering name and optional icon.

### 4) Projects
- `ProjectsSection` (`src/features/ProjectsSection.tsx`)
  - Calls: `getProjects()`
  - Uses: `Project[]` where each project has `title`, `description`, `images[]`, `tools[]`
  - Child components:
    - `ProjectCard` (`src/features/ProjectCard.tsx`) — shows thumbnail, title, short description, tools tags.
    - `ProjectGalleryModal` (`src/features/ProjectGalleryModal.tsx`) — shows project `images[]` in a modal/carousel when user clicks a card.

### 5) Social / Footer
- `SocialLinks` (`src/shared/components/SocialLinks.tsx`)
  - Calls: `getSocialLinks()`
  - Uses: `name[]`, `path[]`, `link[]` (render icons/links)

- `Footer` (`src/shared/components/Footer.tsx`)
  - Calls: `getSocialLinks()` and optionally `getNavLinks()` and `getCV()`
  - Uses: output from above methods to render footer nav, social icons, and CV download link.

## Component responsibilities & DAL call guidance
- DAL calls are synchronous and local (they read validated JSON). Call them directly inside top-level section components (not in deeply nested presentational components) and pass results via props.
- Each DAL method has validation built-in; components may assume data meets the typed contract. Still, components should defensively handle unexpected data (empty arrays, missing fields) with graceful UI fallbacks.
- Tests: existing tests under `src/data/tests/*` call DAL functions directly. When implementing components, write small unit tests that mock DAL outputs (or import the DAL for integration-style tests).

## File layout suggestion (implementation targets)
- `src/features/LandingSection.tsx` (calls `getProfile`)
- `src/features/ProfileImageCarousel.tsx` (child)
- `src/features/ProfileBIO.tsx` (child)
- `src/features/SkillsSection.tsx` (calls `getSkills`)
- `src/features/SkillCategory.tsx` / `SkillItem.tsx` (children)
- `src/features/ProjectsSection.tsx` (calls `getProjects`)
- `src/features/ProjectCard.tsx` / `ProjectGalleryModal.tsx` (children)
- `src/shared/components/NavBar.tsx` (calls `getNavLinks`)
- `src/shared/components/CVDownload.tsx` (calls `getCV`)
- `src/shared/components/SocialLinks.tsx` (calls `getSocialLinks`)
- `src/shared/components/Footer.tsx` (calls `getSocialLinks`, `getNavLinks`, `getCV`)

## Notes / Implementation constraints
- Strict rule: always use the existing DAL methods in [src/data/data-access/access.data.ts](src/data/data-access/access.data.ts). Do not implement alternate fetching or re-parse the JSON files.
- Prefer small presentational components that receive props; place DAL calls at section/container level to keep presentational components pure and testable.
- The DAL expects specific array lengths for some items (see tests). Keep layout responsive to possible validation errors and show fallback UIs if DAL throws.
-Should be mobile first (responsive) design 
-Striclty use given data in DAL do not add generative data.

### Theme & Single-Page Constraints
- The site is a single-page application (SPA). Do not create routes or separate pages — render all sections on the same page and use in-page anchors/refs (from `getNavLinks()`) to navigate smoothly between sections.
- Strictly use the theme tokens and Tailwind utilities defined in [src/tailwind.css](src/tailwind.css). Avoid inline styles or creating new global CSS files. If additional theme tokens are required, extend them only inside `src/tailwind.css` and document the additions.
- Use consistent theme classes (colors, spacing, fonts) across components to preserve a unified design system.

## Next steps (implementation phase)
1. Create the listed component files and wire them into `src/app.tsx` (or the main layout) following the file layout above.
2. Implement props-driven presentational components and unit tests.
3. Integration test pages by running the app and verifying the JSON-driven content renders correctly.

---
Generated after analyzing DAL: [src/data/data-access/access.data.ts](src/data/data-access/access.data.ts)
