/** check-preview: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { ONE, CheckDemo } from '../../../../../apps/docs/src/demo/specialised';

const checkPreview: DocModel = {
  id: 'check-preview', name: 'Check preview', level: 'organism', component: 'CheckPreview', exports: ['CheckPreview', 'ZoomControl', 'micrCells', 'isValidRouting', 'DLT159'], api: ['CheckPreviewProps'],
  description: 'The check face on DLT 159 stock (check on top) with the MICR line placed by character position. Everything Lumber prints is shown in check-ink red.',
  mui: 'Custom', defaults: { showGuides: false, scale: 0.75, bad: false },
  render: p => <CheckDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ bad, ...r }) => ({ companyName: '…', payee: '…', amount: 1893.86, routing: bad ? '121000359' : '121000358', account: '…', checkNumber: '1042', ...r }),
  matrices: [{ id: 'guides', title: 'Guides', rows: { prop: 'showGuides', label: 'Guides', options: [{ value: false, label: 'Print view' }, { value: true, label: 'MICR clear band', description: 'Bottom 5/8in reserved for MICR characters.' }] }, cols: ONE }],
  configurations: { title: 'Validation', items: [{ label: 'Invalid routing number', description: 'Fails the ABA 3-7-1 checksum: the MICR line is not drawn and an error shows.', props: { bad: true } }] },
  playground: [{ kind: 'toggle', prop: 'showGuides', label: 'Guides' }, { kind: 'toggle', prop: 'bad', label: 'Invalid routing' }],
  usage: { anatomy: [['Company and bank', 'Top left and centre'], ['Number and date', 'Top right'], ['Amount in words', 'With security stars'], ['Payee', 'Pay to the order of'], ['Signature', 'Script over a rule'], ['MICR line', 'Aux on-us 45–52, transit 33–43, account from 31']],
    when: ['Check stationery setup and print preview'], dos: ['Validate the routing number with the ABA checksum', 'Keep the bottom 5/8in clear except MICR'], donts: ["Don't print MICR without a MICR font"],
    accessibility: ['An image named with check number, payee and amount'] },
};
export default checkPreview;
