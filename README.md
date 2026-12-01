# Lumber Design System

The single source for Lumber product UI: React components on MUI 9 and MUI X 9 Premium, the Lumber theme and design tokens.

- **Docs:** https://design-system-one-wine.vercel.app (Vercel; every PR also gets a preview URL). Every component has states, configurations, a playground, usage rules, its API and frozen specs.
- **Packages:** `@lumberfi/ui` (components plus theme), `@lumberfi/theme` and `@lumberfi/tokens`, all on GitHub Packages. Install steps are on the docs' Get started page.

```bash
npm ci
npm run dev        # docs at http://localhost:5173
npm test           # token audit, build, rem, conformance and accessibility checks
```

New component: `npm run new:component -- <name> <atom|molecule|organism> <MuiBase>`. See CLAUDE.md for the rules and RECONCILIATION.md for every design decision.
