<!--
  Short, focused instructions for AI coding agents working on this workspace.
  Keep this file concise (20-50 lines) and reference concrete files/patterns.
-->

# Copilot instructions — PortfolioV3

Quick goal: make small, safe edits that follow the project's patterns (Vite + React + Tailwind). Use the files named below as the primary source of truth.

- Project type: React app scaffolded for Vite. Dev server: `npm run dev`. Build: `npm run build`. Lint: `npm run lint`.
- CSS: Tailwind utilities are used via the `@tailwindcss/vite` plugin and a global stylesheet at `global.css` (imports Tailwind). Several components rely on Tailwind classes directly.

Key files to read before changing behavior:
- `src/App.jsx` — top-level composition, background handling, theme toggle wiring, where `CustomCursor`, `Preloader`, `Timeline`, and `Hero` are mounted.
- `global.css` — global variables, font import, and site-level CSS. Note: earlier edits include a non-standard `@theme` block; prefer `:root` and `.dark` for variables.
- `src/Components/CustomCursor.jsx` — custom cursor logic; disabled automatically on touch devices. Avoid changing cursor handling unless you also update `.custom-cursor-hide` in `global.css`.
- `src/Components/Preloader.jsx` — loading/progress UI the app uses before mounting main content.
- `src/Components/Timeline/Timeline.jsx` — horizontal timeline implementation. It mixes sticky layout and scroll-driven transforms (framer-motion or manual scroll math). If modifying scroll behaviour, adjust the parent height and mapping between vertical progress → horizontal translation.
- `src/Components/Hero/Hero.jsx` and `src/Components/Navbar/Navbar.jsx` — common UI patterns and Tailwind usage.

Project-specific patterns and gotchas
- Tailwind utilities are used heavily; add or update colors in `tailwind.config.js` if you want project-wide utility names like `text-primary` or `text-dark`. If `tailwind.config.js` is missing, create one that enables `darkMode: 'class'` and maps the CSS variables from `global.css` into `theme.extend.colors`.
- Images used in components come from two places: `public/` and `src/assets/`. Tailwind `bg-[url('/...')]` expects a public path (leading `/`) — prefer moving static backgrounds to `public/` or import images in JS and use inline styles.
- Be careful with `w-dvw` / `h-dvh` utilities — they are non-standard Tailwind tokens in many setups. Prefer `w-full`, `min-w-max`, or explicit pixel/percent/viewport values unless you confirm the project’s custom utilities.
- Horizontal timeline / gallery: the pattern in `Timeline.jsx` uses a tall parent (many `vh`) to create vertical scroll space and a sticky inner container whose X translation is driven by scroll progress. When adjusting movement speed or start/end points, change the mapping function, and ensure the section's height provides the necessary scroll length.
- Third-party incompatibilities: package.json lists `react@19.x` but some packages (for example `@theme-toggles/react@4.1.0`) require React 18 or earlier. Avoid upgrading or installing packages without checking peerDependencies; prefer `--legacy-peer-deps` only for local experimentation.

Developer commands (PowerShell on Windows):
```
npm run dev    # start vite dev server
npm run build  # production build
npm run preview
npm run lint
```

Small, safe edit checklist for AI agents
1. Read the 3 files listed above that relate to the task (App.jsx, global.css, component file).
2. Run quick search for the CSS class or component name to discover all usages before renaming.
3. If changing Tailwind utilities or colors, update (or add) `tailwind.config.js` and restart the dev server.
4. When changing scroll math (Timeline), test by increasing parent height locally to validate full range.
5. Persist theme with `localStorage` only if you update both `global.css` variables and Tailwind color mapping.

If anything is ambiguous, ask the repo maintainer for clarification about:
- Whether `tailwind.config.js` should be added/committed (it may be missing).
- Whether `@theme-toggles/react` is required (it may be causing peer conflicts with React 19).

Example references: `src/App.jsx`, `global.css`, `src/Components/Timeline/Timeline.jsx`, `src/Components/CustomCursor.jsx`.

---
If you'd like I can merge this into an existing file or expand any section (build, tests, or the Timeline scroll math) with concrete code snippets.
