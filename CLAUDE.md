# Lumber Design System v2

React components for Lumber's product UI, built on MUI 9 and MUI X 9 Premium. The repo holds:
- the docs site: https://design-system-one-wine.vercel.app (Vercel);
- the packages `@lumberfi/tokens`, `@lumberfi/theme` and `@lumberfi/ui` (GitHub Packages).

## Layout

```
packages/tokens/src/tokens.ts           every visual value (colour, space, size, font, radius, motion, component geometry)
packages/theme/src/lib.ts               tv('token') → CSS variable, shared style helpers (BTN, FIELD, MENU_PAPER…)
packages/theme/src/createLumberTheme.ts composes all component styles into the MUI theme
packages/ui/src/components/<name>/      ONE FOLDER PER COMPONENT
  <Name>.tsx            the component: wraps MUI, sets data-lds-* attributes, no styling
  <name>.styles.ts      its theme rules (global .lds-<name> classes and Mui* overrides), tokens only
  <id>.docs.tsx         its docs model (states matrix, sizes, configurations, playground, usage)
  <name>.spec.json      frozen computed values the conformance test checks
apps/docs/              docs site: doc-kit renders every model; demo/ holds shared demo data
RECONCILIATION.md       every design decision and why (Figma vs prototypes vs system)
```

The theme index, docs nav, fixtures and spec list are **generated** (`npm run gen`) from the component folders.
Never edit `*.generated.ts` or `apps/docs/src/generated/*`.

## Adding a component

1. Run `npm run new:component -- <kebab-name> <atom|molecule|organism> <MuiBase>`. It scaffolds the four files and adds the export.
2. Build `<Name>.tsx` from existing atoms and molecules first. Reach for MUI directly only for the base element.
3. Put every style in `<name>.styles.ts`, using `tv('token')` only.
   - If no token fits, add one to `tokens.ts`: a global scale step, or `component.<name>.<part>` for geometry unique to the component.
4. Fill the docs model: real Lumber examples, every state, every configuration.
5. Freeze its key values in `<name>.spec.json`.
6. Run `npm test -- --only <name>`, then `npm test` before opening the PR.

## Changing a component

Touch only its folder. If a change needs a new token, edit `tokens.ts` too. If a change alters a decision, add a row to RECONCILIATION.md.

## Rules

- **Tokens only.**
  - No raw rem, px, %, ms, hex, rgb, font weight or line height in the theme or components.
  - `npm run audit:tokens` fails on any. 1px hairlines are allowed.
  - `tv()` throws on unknown token names.
- **rem everywhere.** MUI X props that need px use `useRootPx`.
- **Light mode only. Slate neutrals.**
- **Values come from the product prototypes and RECONCILIATION.md; structure and naming come from Figma.** When they disagree, record it in the model's `conflicts`.
- **Accessibility:**
  - axe must report no serious or critical issues on every page and open popup.
  - No interactive element inside another, e.g. a button in an accordion header: use the `actions` slot.
- **Docs examples are Lumber screens, built from the library only.** No invented content. KPI cards don't belong in panels.
- **Every PR carries a changeset** (`npx changeset`). patch = fix, minor = new component or prop, major = breaking.

## Commands

- `npm run dev`: the docs site with hot reload at http://localhost:5173.
- `npm run gen`: regenerate indexes.
- `npm run typecheck`.
- `npm run build`: prebuild, then the docs site to `dist/site` (what Vercel deploys).
- `npm run build:packages`: the three packages to `packages/*/dist` (tsup).
- `npm test`: token audit, build, then units (rem), conformance and axe (every page and popup) against `vite preview`.
- `npm test -- --only <folder>`: the same, scoped to one component folder.
- `npm test -- --url <url>`: the browser checks against a running site, e.g. a Vercel preview.

## Releases

- Pushes to `main` deploy the docs to production on Vercel. Every PR gets a protected preview URL.
- Changesets collects the notes into a "Version packages" PR. Merging it:
  1. bumps the three packages together;
  2. writes the CHANGELOGs, which the docs show on What's new;
  3. publishes to GitHub Packages.

The MUI X licence key comes from `LUMBER_MUI_X_LICENSE` (Vercel env) or `.env.local`. Never commit it.
