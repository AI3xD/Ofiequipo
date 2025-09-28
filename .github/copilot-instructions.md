# Copilot Instructions for AI Agents

## Project Overview
- This is a React + TypeScript project using Vite for fast development and HMR.
- Main UI code is in `src/` (notably `App.tsx`, `main.tsx`).
- CSS is split between `css/` (global styles) and `src/index.css` (app-specific styles).
- Images and assets are in `src/assets/`.

## Build & Run
- Use Vite for development and builds:
  - **Start dev server:** `npm run dev`
  - **Build for production:** `npm run build`
  - **Preview production build:** `npm run preview`
- Entry point: `src/main.tsx` mounts the app to the DOM.

## Linting & Type Checking
- ESLint config is in `eslint.config.js`.
- TypeScript configs: `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`.
- For stricter linting, see README for recommended ESLint plugins and config extensions.

## Component & Styling Patterns
- Main component: `App.tsx` (uses functional components, CSS classes).
- CSS classes follow BEM-like naming (e.g., `HeaderPrincipal`, `Contenedor-Imagen`).
- Images are imported as modules (e.g., `import Logo from './assets/OfiequipoTampLogo.png'`).
- Normalize styles via `normalize.css`.

## Navigation & Structure
- Header navigation is hardcoded in `App.tsx`.
- No routing library detected; navigation is via anchor tags.

## Conventions & Patterns
- Use TypeScript for all React components.
- Prefer functional components and hooks (though hooks are currently commented out).
- Asset imports use relative paths from `src/`.
- Keep global styles in `css/`, app-specific in `src/`.

## External Dependencies
- Vite, React, TypeScript, ESLint (see `package.json` for details).
- No backend or API integration detected.

## Example: Adding a New Component
1. Create a `.tsx` file in `src/`.
2. Import and use it in `App.tsx` or `main.tsx`.
3. Add styles to `css/App.css` or a new CSS file.

## Key Files
- `src/App.tsx`: Main app component.
- `src/main.tsx`: Entry point.
- `css/App.css`, `css/normalize.css`: Styles.
- `eslint.config.js`: Linting rules.
- `vite.config.ts`: Vite config.

---

If any conventions or workflows are unclear, please provide feedback so this guide can be improved.