/** accordion: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, ACC, ACC_CASES } from '../../../../../apps/docs/src/demo/data';

const accordion: DocModel = {
  id: 'accordion', name: 'Accordion', level: 'organism', component: 'Accordion', exports: ['Accordion', 'AccordionItem'], api: ['AccordionProps', 'AccordionItem'],
  description: 'Sections people open one or several at a time: earnings breakdowns (list) and readiness checks (cards). Tinted headers turn grey when open; plain headers stay white for small and nested accordions.',
  mui: 'Accordion + AccordionSummary + AccordionDetails', defaults: { appearance: 'list', headerAppearance: 'tinted', defaultOpen: ['earn'] },
  render: p => { const { case: _c, ...r } = p as { case?: string }; return <div style={{ width: '100%', minWidth: '13rem' }}><UI.Accordion key={JSON.stringify(r)} items={ACC} {...P(r)} /></div>; },
  toProps: ({ case: _c, ...r }) => ({ ...r, headerAppearance: r.headerAppearance === 'tinted' ? undefined : r.headerAppearance, items: '{items}', defaultOpen: Array.isArray(r.defaultOpen) && r.defaultOpen.length ? '{["earn"]}' : undefined }),
  matrices: [
    { id: 'header', title: 'Header × state', description: 'The first header in each state. Tinted: white closed, grey (color.background.neutral) open, darker grey (neutral.hovered) on hover. Plain: white, light grey on hover.',
      rows: { prop: 'headerAppearance', label: 'Header', options: [{ value: 'tinted', label: 'Tinted', description: 'Default. Sections people work through.' }, { value: 'plain', label: 'Plain', description: 'Small or nested accordions; always white.' }] },
      cols: { kind: 'prop', prop: 'case', label: 'State', options: ACC_CASES } },
    { id: 'appearance', title: 'Appearance', description: 'List: rows in one box. Cards: each item its own card with a 4rem header.', rows: { prop: 'appearance', label: 'Appearance', options: [{ value: 'list', label: 'List', description: 'Rows in one box.' }, { value: 'cards', label: 'Cards', description: 'Separate cards, 4rem headers.' }] },
      cols: { kind: 'prop', prop: 'case', label: 'State', options: [ACC_CASES[0], ACC_CASES[2]] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Header action', description: 'actions on an item: one small button beside the header button (Add earning).', props: {}, render: () => <div style={{ width: '100%', minWidth: '20rem' }}><UI.Accordion appearance="cards" defaultOpen={['earn']} items={[{ ...ACC[0], actions: <UI.Button size="sm" hierarchy="secondary-gray" leadingIcon="plus">Add earning</UI.Button> }, ACC[1]]} /></div>, code: "items={[{ id: 'earn', title: 'Earnings', actions: <Button size=\"sm\">Add earning</Button>, content }]}" }] },
  playground: [sel('appearance', 'Appearance', [{ value: 'list', label: 'List' }, { value: 'cards', label: 'Cards' }]), sel('headerAppearance', 'Header', [{ value: 'tinted', label: 'Tinted' }, { value: 'plain', label: 'Plain' }]), sel('type', 'Type', [{ value: 'multiple', label: 'Multiple' }, { value: 'single', label: 'Single' }]), sel('chevron', 'Chevron', [{ value: 'start', label: 'Start' }, { value: 'end', label: 'End' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: { anatomy: [['Header', 'Chevron, title, meta (amount, badge), optional action button'], ['Header colour', 'Tinted: white → grey when open, darker on hover. Plain: always white'], ['Content', 'Any']],
    when: ['Long detail people scan by section'], dos: ['Put the summary figure in meta', 'Use plain headers for small accordions inside cards and panels', 'Put a section action (Add earning) in actions, not in meta'], donts: ["Don't hide required fields in closed sections", "Don't put buttons in title or meta: the header is itself a button"], accessibility: ['Headers are buttons inside h3 with aria-expanded and aria-controls', 'actions sit outside the header button so both are reachable'] },
};
export default accordion;
