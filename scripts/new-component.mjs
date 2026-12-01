/**
 * Scaffold a component folder: npm run new:component -- <kebab-name> [atom|molecule|organism] [MuiBase]
 *   packages/ui/src/components/<name>/<Name>.tsx        the component (wraps an MUI component; no styling here)
 *   packages/ui/src/components/<name>/<name>.styles.ts  its theme rules: tokens only (tv('…'))
 *   packages/ui/src/components/<name>/<name>.docs.tsx   its docs model: states, configurations, playground, usage
 *   packages/ui/src/components/<name>/<name>.spec.json  frozen values the conformance test checks
 * and adds one export line to packages/ui/src/index.ts. The theme, docs nav, fixtures and tests pick the folder up
 * automatically (scripts/gen-index.mjs).
 */
import fs from 'fs';
import path from 'path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const [name, level = 'molecule', mui = 'Box'] = process.argv.slice(2);
if (!name || !/^[a-z][a-z0-9-]*$/.test(name)) { console.error('Usage: npm run new:component -- <kebab-name> [atom|molecule|organism] [MuiBase]'); process.exit(1); }
if (!['atom', 'molecule', 'organism'].includes(level)) { console.error(`Level must be atom, molecule or organism (got ${level})`); process.exit(1); }
const Name = name.split('-').map(w => w[0].toUpperCase() + w.slice(1)).join('');
const camel = Name[0].toLowerCase() + Name.slice(1);
const title = name.split('-').map((w, i) => i ? w : w[0].toUpperCase() + w.slice(1)).join(' ');
const dir = path.join(root, 'packages/ui/src/components', name);
if (fs.existsSync(dir)) { console.error(`${path.relative(root, dir)} already exists`); process.exit(1); }
fs.mkdirSync(dir, { recursive: true });

const files = {
  [`${Name}.tsx`]: `import React from 'react';
import { cx } from '../../lib/utils';

export interface ${Name}Props {
  /** What it shows. */
  children?: React.ReactNode;
  /** Visual variant. Add each variant to the docs matrix and the spec. */
  appearance?: 'default' | 'subtle';
  /** Docs and tests only: forced interaction state. */
  forceState?: 'hover' | 'focus';
}

/** ${title} (${mui}): one line on what it is for. Styling lives in ${name}.styles.ts, never here. */
export function ${Name}({ children, appearance = 'default', forceState }: ${Name}Props) {
  return <div className={cx('lds-${name}')} data-lds-appearance={appearance} data-lds-state={forceState}>{children}</div>;
}
`,
  [`${name}.styles.ts`]: `/** ${name}: theme styles. Merged into createLumberTheme() through the generated index. Tokens only: tv('…'). */
import type { ComponentStyles } from '../../../../theme/src/lib';
import { tv } from '../../../../theme/src/lib';

const styles: ComponentStyles = {
  global: {
    '.lds-${name}': { display: 'flex', alignItems: 'center', gap: tv('space.100'), font: tv('font.body'), color: tv('color.text'),
      '&[data-lds-appearance="subtle"]': { color: tv('color.text.subtlest') } },
  },
};
export default styles;
`,
  [`${name}.docs.tsx`]: `/** ${name}: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel, Props } from '../../../../../apps/docs/src/doc-kit/model';

// eslint-disable-next-line @typescript-eslint/no-explicit-any -- model props are validated by the matrix options
const P = (p: Props): any => p;

const ${camel}: DocModel = {
  id: '${name}', name: '${title}', level: '${level}', component: '${Name}', exports: ['${Name}'], api: ['${Name}Props'],
  description: 'One or two sentences: what it is and when to use it.', mui: '${mui}',
  defaults: { appearance: 'default', children: 'Label' }, childrenProp: 'children',
  render: p => <UI.${Name} {...P(p)} />,
  matrices: [{ id: 'appearance', title: 'Appearance × state', rows: { prop: 'appearance', label: 'Appearance', options: [
    { value: 'default', label: 'Default', description: 'Most uses.' }, { value: 'subtle', label: 'Subtle', description: 'Secondary content.' }] },
    cols: { kind: 'state', states: ['default'] } }],
  playground: [{ kind: 'select', prop: 'appearance', label: 'Appearance', options: [{ value: 'default', label: 'Default' }, { value: 'subtle', label: 'Subtle' }] }, { kind: 'text', prop: 'children', label: 'Label' }],
  usage: { anatomy: [['Root', 'Text']], when: ['…'], dos: ['…'], donts: ['…'], accessibility: ['…'] },
};
export default ${camel};
`,
  [`${name}.spec.json`]: JSON.stringify({ [name]: { mui, checks: [
    { spec: `${name}--appearance--default--default`, state: 'rest', target: `.lds-${name}`, expect: { color: 'rgb(17, 25, 39)' } },
  ] } }, null, 1) + '\n',
};
for (const [f, src] of Object.entries(files)) fs.writeFileSync(path.join(dir, f), src);

const index = path.join(root, 'packages/ui/src/index.ts');
fs.appendFileSync(index, `export * from './components/${name}/${Name}';\n`);
console.log(`Created packages/ui/src/components/${name}/ (${Object.keys(files).join(', ')}) and exported ${Name}.
Next: build the component, fill the docs model and spec, then: npm test -- --only ${name}`);
