/**
 * Package builds (npm run build:packages): ESM + type declarations for @lumberfi/tokens, @lumberfi/theme and @lumberfi/ui.
 * Peer dependencies (React, MUI, MUI X, Emotion) stay external; each package bundles the workspace code it imports,
 * so @lumberfi/ui works on its own. CSS is injected at runtime: no stylesheet import needed.
 */
import { defineConfig } from 'tsup';
import fs from 'fs';

const peers = (pkg: string) => {
  const p = JSON.parse(fs.readFileSync(`packages/${pkg}/package.json`, 'utf8'));
  return [...Object.keys(p.peerDependencies ?? {}), ...Object.keys(p.dependencies ?? {})];
};
const external = (pkg: string) => [...peers(pkg), /^@mui\//, /^@emotion\//, /^react($|\/)/, /^react-dom($|\/)/];
const common = { format: ['esm'] as const, dts: true, sourcemap: true, target: 'es2020', treeshake: true, injectStyle: true, loader: { '.json': 'json' as const } };

export default defineConfig([
  { ...common, entry: { index: 'packages/tokens/src/tokens.ts' }, outDir: 'packages/tokens/dist', clean: false, external: external('tokens') },
  { ...common, entry: { index: 'packages/theme/src/index.ts' }, outDir: 'packages/theme/dist', clean: true, external: external('theme') },
  { ...common, entry: { index: 'packages/ui/src/index.ts' }, outDir: 'packages/ui/dist', clean: true, external: external('ui') },
]);
