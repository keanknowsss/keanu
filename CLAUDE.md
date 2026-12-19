# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

Personal portfolio site (live at https://theinventor.vercel.app): a single-page React 19 + TypeScript app built with Vite 7 and Tailwind CSS v4. No router, no backend in this repo, no test suite.

## Commands

```powershell
npm run dev       # Vite dev server
npm run build     # production build to dist/
npm run lint      # ESLint (flat config, eslint.config.js)
npm run preview   # serve the built dist/
```

There are no tests. Type checking happens only through the editor / `npx tsc -b`; `npm run build` does **not** run `tsc`.

## Architecture

- `src/App.tsx` stacks the page sections in order (Introduction → Skills → Projects → Connect → Footer) and mounts the global `react-hot-toast` `<Toaster>` with a z-index above the modals' `z-50`.
- **Project content is data-driven**: all portfolio entries live in `src/assets/projects.ts` (typed `ProjectType`). `Projects.tsx` renders a `Project` card per entry, which opens `ProjectModal` (Headless UI dialog + Swiper carousel of `carouselImages`). To add or edit a project, change `projects.ts` and drop images in `public/<project-slug>/` (`cover.webp`, `1.webp`, `2.webp`, …), referenced by absolute paths like `/careva/1.webp`. Images are WebP: drop PNG/JPG sources in `public/` and run `npm run optimize-images` (`scripts/optimize-images.mjs`, needs the `sharp` devDependency) to convert, resize and delete the originals.
- Tag `type` values (`fe`, `be`, `db`, …) are used directly as CSS class names on tag `<li>`s; their colors are defined in `src/styles/App.css`. A new tag type needs a matching class there.
- **Styling**: `src/styles/App.css` imports Tailwind and `theme.css`, which declares Tailwind v4 `@theme` tokens (`primary`, `secondary`, fonts `inter`/`fira`/`poppins`). Use those tokens rather than raw hex values. The fonts are self-hosted with `@fontsource` (latin subset, one import per weight in `src/main.tsx`); using a new weight means adding its import there. Tailwind is wired via the `@tailwindcss/vite` plugin; there is no `tailwind.config.js`.
- **Contact form**: `ContactModal.tsx` POSTs to an external API whose URL comes from `src/config/api.ts`, built from `VITE_API_BASE_URL` + `VITE_API_CONTACT_ENDPOINT`. Locally these come from `.env` / `.env.production` (gitignored); in production they come from Vercel's Environment Variables. The form is currently turned off by `CONTACT_FORM_ENABLED = false` in `src/config/api.ts`. While it is false, the hero "Get in Touch" button in `Introduction.tsx` is a `mailto:` link (and `ContactModal` is not mounted); when it is true, that spot renders the form button and modal again. In `Connect.tsx` the email is a `mailto:` link with a copy button and the phone number is a tap-to-copy button, both using the shared `copyToClipboard` helper in `src/utils/copyToClipboard.ts`. The email, phone and mailto subject live in `src/config/contact.ts`, the single place for the contact details (used by `Connect.tsx`, `Introduction.tsx` and `ContactModal.tsx`).
- The resume is `public/Keanu_Dwight_CV.pdf`, opened in a new tab by the View CV button in `Introduction.tsx` and the nav's CV link in `Nav.tsx` (there is no download button). Updating the resume means replacing that file (keep the name).

## Universal rules of engagement

- NEVER add "Co-Authored-By: Claude" or "Generated with Claude Code" attributions to commits, PR descriptions, or any output
- Commit messages follow Conventional Commits (`<type>[(scope)]: <description>`) and branch names
  follow Conventional Branch (`<type>/<description>`, `main` unprefixed). Both are required for
  every commit and every branch you create. See `docs/agents/commits-and-branches.md` for the
  types, the breaking-change marker, and the issue-number convention.
- **Nothing is committed or pushed without the user's explicit approval** (this overrides any skill
  that says to commit). Pushing to `main` deploys the live site.

## Deployment

Hosted on Vercel, linked to the GitHub repo: every push to `main` builds and deploys to production (pull requests get preview URLs). There is no GitHub Actions workflow. `vercel.json` sets the Vite build (`npm run build` → `dist/`) and rewrites any path that isn't a real file to `/index.html`, since the app has no client-side routes. `VITE_API_*` variables, when needed, are set in the Vercel project's Environment Variables, not in GitHub secrets.
