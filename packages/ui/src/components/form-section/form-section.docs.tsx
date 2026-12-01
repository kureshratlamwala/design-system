/** form-section: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/data';

const formSection: DocModel = {
  id: 'form-section', name: 'Form section', level: 'organism', component: 'FormSection', exports: ['FormSection'], api: ['FormSectionProps'],
  description: 'A titled group of fields: title column beside the fields on settings pages, title above inside modals and panels.',
  mui: 'Custom (grid)', defaults: { title: 'Accrual', description: 'How vacation pay builds up for this pay group.', layout: 'side', columns: 1 },
  render: p => <div style={{ width: '100%', minWidth: '40rem' }}><UI.FormSection {...P(p)}><UI.TextField label="Accrual rate" format="percent" defaultValue="4" /><UI.Select label="Accrues on" options={[{ value: 'h', label: 'Hours worked' }, { value: 'g', label: 'Gross pay' }]} defaultValue="h" /></UI.FormSection></div>,
  toProps: r => ({ ...r, children: undefined }),
  matrices: [{ id: 'layout', title: 'Layouts', rows: { prop: 'layout', label: 'Layout', options: [{ value: 'side', label: 'Side', description: 'Settings pages.' }, { value: 'stacked', label: 'Stacked', description: 'Modals and panels.' }] }, cols: { kind: 'prop', prop: 'columns', label: 'Columns', options: [{ value: 1, label: '1' }, { value: 2, label: '2' }] } }],
  playground: [{ kind: 'text', prop: 'title', label: 'Title' }, sel('layout', 'Layout', [{ value: 'side', label: 'Side' }, { value: 'stacked', label: 'Stacked' }]), sel('columns', 'Columns', [{ value: 1, label: '1' }, { value: 2, label: '2' }])],
  usage: { anatomy: [['Title column', '17.5rem max'], ['Fields', '1.25rem gaps'], ['Divider', 'Between sections']], when: ['Settings pages and long forms'], dos: ['Keep sections short and named by what they set'], donts: ["Don't exceed 51.75rem width"], accessibility: ['A section with an h3; fields keep their own labels'] },
};
export default formSection;
