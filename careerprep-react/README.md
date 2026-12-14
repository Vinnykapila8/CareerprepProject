# CareerPrep — React version

The original HTML/CSS/vanilla-JS project, converted to **React 18 + Vite + React Router**.
All 17 pages, the dark/light theme, demo auth, dashboard shell, modals, resume builder, quiz and coding checker are kept.
The original stylesheet is reused unchanged (`src/styles/style.css`) plus a tiny `extras.css`.

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in dist/
```

## Where the mandatory React concepts are used
| Requirement | Where |
|---|---|
| `useState()` | Everywhere — filters (`Jobs.jsx`), forms (`ApplyModal.jsx`, `Auth.jsx`), tabs (`Practice.jsx`), theme/session/modals/toasts (`context/AppContext.jsx`) |
| `useRef()` | Canvas + animation id (`Spheres.jsx`), hero slideshow timer (`Home.jsx`), chat scroll/focus (`Advisor.jsx`), modal focus restore & trap (`Modal.jsx`), form first-error focus (`ApplyModal.jsx`, `Auth.jsx`), autosave skip (`Resume.jsx`, `Interview.jsx`), open-once guard (`Courses.jsx`) |
| `useEffect()` | Data loading via `useAsync` (`lib/hooks.js`), slideshow interval, theme → `<html>`, key listeners, autosave, scroll-to-top |
| Images through an Array | `src/data/images.js` — `HERO_SLIDES` (home slideshow, `.map()`) and `COURSE_IMAGES` (course thumbnails, `.find()`) |
| Promise | `src/lib/api.js` — `fetchCollection` (`new Promise` + `setTimeout`), `fetchHomeData` / page loaders (`Promise.all`), `hashPassword` (`crypto.subtle` promise), `getAdvisorRule`, `runCodingTests`; consumed with `.then/.catch/.finally` |

## Resume Builder (`src/pages/Resume.jsx`)
3 templates (Classic / Modern / Compact), 6 accent colours, serif or sans font, live preview, resume-strength checklist, load-sample, export / import as JSON, autosave, and Print / Save as PDF.

## Structure
```
src/
  main.jsx, App.jsx          router + providers
  context/AppContext.jsx     theme, session, toasts, modal stack, save/apply helpers
  lib/                       store (localStorage), helpers, api (Promises), hooks, icons
  data/                      data.js (sample data), images.js (image arrays), advisorRules.jsx
  components/                Layout (public + dashboard shells), Cards, Modal(s), Field, Spheres, ...
  pages/                     one file per page
  assets/images/             SVG artwork used by the image arrays
```

## Route map
`/`, `/courses`, `/internships`, `/jobs`, `/companies`, `/drives`, `/advisor`, `/login`, `/signup` (public; add `?app=1` while signed in to see them inside the dashboard shell)
`/dashboard`, `/applications`, `/saved`, `/resume`, `/interview`, `/practice`, `/feedback`, `/account/:tab` (notifications · profile · settings · help)

## Notes
- Same demo-only behaviour as the original: all data in `localStorage` (`cp_*` keys), rule-based advisor, sample listings.
- Because it uses client-side routing, serve `dist/` with an SPA fallback to `index.html` (`npm run preview` does this).
- `legacy_original/` and `build_pages.py` from the old project are intentionally not included.
