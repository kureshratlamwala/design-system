/** tabs: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, TAB_ITEMS } from '../../../../../apps/docs/src/demo/navigation';

const tabs: DocModel = {
  id: 'tabs', name: 'Tabs', level: 'molecule', component: 'Tabs', exports: ['Tabs', 'TabPanel', 'TabItem'], api: ['TabsProps', 'TabItem', 'TabPanelProps'],
  description: 'Switch between views of the same page. Four Figma types, two sizes, horizontal or vertical, with optional counts and icons.',
  mui: 'Tabs + Tab', figma: { page: 'Tabs', node: '43:0' },
  defaults: { type: 'underline', size: 'sm', label: 'Requests' },
  render: p => <div style={{ width: p.orientation === 'vertical' ? '12rem' : 'fit-content', maxWidth: '100%' }}><UI.Tabs items={TAB_ITEMS} {...P(p)} /></div>,
  toProps: r => ({ ...r, items: '{items}' }),
  matrices: [{ id: 'types', title: 'Type × state', description: 'Hover and focus are shown on the first unselected tab.', rows: { prop: 'type', label: 'Type', options: [
    { value: 'underline', label: 'Underline', description: 'Tabs in cards, modals and panels.' }, { value: 'underline-filled', label: 'Underline filled', description: 'The page-level tab bar: tinted active tab, thicker line.' },
    { value: 'button-brand', label: 'Button brand', description: 'Compact tabs inside a section.' }, { value: 'button-gray', label: 'Button gray', description: 'Quieter compact tabs.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  sizes: { prop: 'size', options: [{ value: 'sm', label: 'sm', description: '0.875rem text.' }, { value: 'md', label: 'md', description: '1rem text: page-level tab bars.' }],
    measure: [{ label: 'Height', prop: 'height', target: '.MuiTab-root' }, { label: 'Text', prop: 'font-size', target: '.MuiTab-root' }] },
  configurations: { title: 'Configurations', items: [
    { label: 'Vertical', description: 'Settings sections and side panels.', props: { orientation: 'vertical' } },
    { label: 'Vertical, button gray', description: 'Quieter side lists.', props: { orientation: 'vertical', type: 'button-gray' } },
    { label: 'With icons', description: 'Icons before labels.', props: {}, render: () => <UI.Tabs label="Views" items={[{ id: 'l', label: 'List', icon: 'menu' }, { id: 'c', label: 'Calendar', icon: 'calendar' }]} />, code: 'items={[{ id: "l", label: "List", icon: "menu" }, …]}' },
  ] },
  playground: [sel('type', 'Type', [{ value: 'underline', label: 'Underline' }, { value: 'underline-filled', label: 'Underline filled' }, { value: 'button-brand', label: 'Button brand' }, { value: 'button-gray', label: 'Button gray' }]),
    sel('size', 'Size', [{ value: 'sm', label: 'sm' }, { value: 'md', label: 'md' }]), sel('orientation', 'Orientation', [{ value: 'horizontal', label: 'Horizontal' }, { value: 'vertical', label: 'Vertical' }]), { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: {
    anatomy: [['Tab', 'Label, optional icon and count'], ['Indicator', 'Underline types only'], ['Panel', 'TabPanel, linked by id']],
    when: ['Two to seven views of the same object'], whenNot: ['Filtering one list: use SegmentedControl', 'Steps in order: use Stepper'],
    dos: ['Use underline-filled once per page, at the top', 'Show counts that help people choose'], donts: ["Don't wrap tabs onto two lines", "Don't use tabs for actions"],
    accessibility: ['role="tablist" with aria-selected; arrow keys move between tabs', 'Each tab controls a TabPanel (aria-controls / aria-labelledby)'],
  },
  conflicts: [{ item: 'Active colour', figma: 'Brand 700 text and underline', product: 'Brand #2970ff text, 0.125rem underline (0.1875rem page-level)', kept: 'Product' },
    { item: 'Tab bar border', figma: 'Grey line under the bar', product: 'Same (#e3e8ef)', kept: 'Both' }],
};
export default tabs;
