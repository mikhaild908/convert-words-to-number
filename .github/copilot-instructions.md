# Copilot Instructions

## Commands

```bash
npm run dev        # Start dev server at localhost:5173
npm run build      # Type-check + production build (tsc -b && vite build)
npm run lint       # Run ESLint
npm run preview    # Preview production build locally
npm run deploy     # Build and deploy to GitHub Pages
```

There is no test suite — linting is the only automated quality check.

## Architecture

This is a single-purpose React 19 + TypeScript app that converts English number words to numeric values (e.g., "twenty three million" → 23,000,000).

**Data flow:**
```
App.tsx (UI + state)  →  src/utils/converter.ts (conversion engine)  →  result displayed
```

- `App.tsx` owns all state (`input`, `result`, `isConverting`) via `useState`. No external state management.
- `src/utils/converter.ts` exports the core `wordsToNumberConverter` function. It uses a token-based greedy matching algorithm: normalizes input to lowercase, strips spaces, then greedily matches longest tokens first (prevents "nineteen" matching as "nine"+"teen"). Multiplier tokens (`hundred`, `thousand`, `million`, `billion`) use a two-accumulator strategy: `previousValue` (accumulated large units) + `currentValue` (active running sum).
- The convert button has a 300ms artificial delay with `isConverting` state for UX animation.

**Vite base path** is set to `/convert-words-to-number/` for GitHub Pages deployment — keep this when modifying `vite.config.ts`.

## Conventions

### TypeScript
- Full strict mode enabled (`strict: true`, `noUnusedLocals`, `noUnusedParameters`, `verbatimModuleSyntax`). Do not add `// @ts-ignore` or type assertions to work around errors.
- `moduleResolution: "bundler"` — import `.ts`/`.tsx` files directly without extension omission issues.
- TypeScript does not emit files (`noEmit: true`); Vite handles the actual output.

### CSS
- **Pure CSS with CSS variables** — no CSS-in-JS, no utility frameworks. All design tokens live in `index.css` as `--variable-name` properties.
- Transitions use the defined tokens: `--transition-fast` (150ms), `--transition-base` (300ms), `--transition-slow` (500ms).
- Animations use only `transform` and `opacity` (no layout-triggering properties).
- Always include `@media (prefers-reduced-motion: reduce)` overrides when adding animations.
- Responsive sizing uses `clamp()` for fluid values; hard breakpoints at 480px and 768px.
- Dark mode is handled via `@media (prefers-color-scheme: dark)` overriding the same CSS variables — do not add separate dark-mode class logic.

### Naming
- CSS classes: `kebab-case`
- TypeScript functions/variables: `camelCase`
- React components: `PascalCase`, exported as `default`

### ESLint
- Flat config format (`eslint.config.js`). Extends `typescript-eslint/recommended`, `react-hooks`, and `react-refresh/vite`.
- `dist/` is ignored by ESLint.

### Accessibility
- All interactive elements must have ARIA labels.
- Use `focus-visible` for focus indicators (2px cyan outline).
- Include `@media (prefers-contrast: more)` overrides for new styled elements.
- The `.sr-only` utility class is defined in `index.css` for screen-reader-only content.
