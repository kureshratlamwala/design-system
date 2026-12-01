/** pagination: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, PagerDemo } from '../../../../../apps/docs/src/demo/navigation';

const pagination: DocModel = {
  id: 'pagination', name: 'Pagination', level: 'molecule', component: 'Pagination', exports: ['Pagination'], api: ['PaginationProps'],
  description: 'Move through pages of a table or list: the range, rows per page and page numbers. Below 36rem wide it collapses to "Page 3 of 13".',
  mui: 'Pagination + PaginationItem', figma: { page: 'Pagination', node: '225:7288' },
  defaults: { variant: 'full' },
  render: p => <PagerDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ narrow: _n, ...r }) => ({ ...r, page: '{page}', pageSize: '{pageSize}', total: '{312}', onPageChange: '{setPage}', onPageSizeChange: r.variant === 'minimal' ? undefined : '{setPageSize}' }),
  matrices: [{ id: 'variants', title: 'Variants', rows: { prop: 'variant', label: 'Variant', options: [
    { value: 'full', label: 'Full', description: 'Tables: range, rows per page, numbers.' }, { value: 'minimal', label: 'Minimal', description: 'Cards and narrow panels: arrows and "Page 3 of 13".' }] },
    cols: { kind: 'prop', prop: 'narrow', label: 'Width', options: [{ value: false, label: '48rem' }, { value: true, label: '22rem (collapsed)' }] } }],
  playground: [sel('variant', 'Variant', [{ value: 'full', label: 'Full' }, { value: 'minimal', label: 'Minimal' }]), { kind: 'toggle', prop: 'narrow', label: 'Narrow container' }],
  usage: {
    anatomy: [['Range', '"1–25 of 312 employees"'], ['Rows per page', 'Select, 10/25/50/100'], ['Pages', 'Previous, numbers with …, Next'], ['Status', '"Page 3 of 13" when narrow']],
    when: ['Tables and lists over one page'], whenNot: ['Infinite feeds', 'Short lists: show everything'],
    dos: ['Keep pagination at the bottom of the table card'], donts: ["Don't reset the page when people sort"],
    accessibility: ['nav aria-label="Pagination"; the current page has aria-current', 'Buttons are named "Page 4", "Next page"'],
  },
  conflicts: [{ item: 'Previous/Next', figma: 'Text buttons with arrows', product: 'Arrow icon buttons', kept: 'Figma (arrow + text) at full width; icons only when minimal' }],
};
export default pagination;
