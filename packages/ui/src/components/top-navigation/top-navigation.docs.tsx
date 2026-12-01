/** top-navigation: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { sel, TopNavDemo } from '../../../../../apps/docs/src/demo/shell';

const topNav: DocModel = {
  id: 'top-navigation', wide: true, name: 'Top navigation', level: 'organism', component: 'TopNavigation', exports: ['TopNavigation', 'Logo', 'TopNavItem', 'TopNavAction'], api: ['TopNavigationProps', 'TopNavItem', 'TopNavAction'],
  description: 'The grey bar at the top of every page: logo, product sections (with flyouts), and notifications and settings. It folds into a menu on narrow screens.',
  mui: 'Custom header + DropdownMenu', figma: { page: 'Application navigation', node: '82:1862' },
  defaults: { collapseBelow: 'md' },
  render: p => <TopNavDemo key={JSON.stringify(p)} {...p} />,
  toProps: ({ narrow: _n, ...r }) => ({ ...r, logo: '{<Logo />}', items: '{sections}', actions: '{actions}', activeId: '{current}', onNavigate: '{navigate}' }),
  matrices: [{ id: 'states', title: 'Item states', description: 'Hover and focus on the first item; "Pay" is active (a flyout item is the current page).', rows: { prop: 'narrow', label: 'Width', options: [{ value: false, label: 'Wide', description: 'Items in the bar.' }] }, cols: { kind: 'state', states: ['default', 'hover', 'focus'] }, transpose: true }],
  configurations: { title: 'Configurations', items: [{ label: 'Collapsed', description: 'Below collapseBelow the items move into a menu button.', props: { narrow: true } }] },
  playground: [sel('collapseBelow', 'Collapse below', [{ value: 'sm', label: 'sm · 36rem' }, { value: 'md', label: 'md · 56rem' }, { value: 'lg', label: 'lg · 76rem' }]), { kind: 'toggle', prop: 'narrow', label: 'Narrow (30rem)' }],
  usage: { anatomy: [['Logo', 'Lumber mark and wordmark, 1.875rem tall'], ['Sections', 'Buttons; flyouts for groups'], ['Actions', 'Notifications (count), Settings'], ['Menu', 'Narrow screens']], when: ['Every product page, once'],
    dos: ['Keep sections to six or fewer', 'Mark the section of the current page as active'], donts: ["Don't put page actions in the top bar"],
    accessibility: ['nav aria-label="Main"; the current section has aria-current="page"', 'Counts are part of the button name ("Notifications, 3 new")'] },
  conflicts: [{ item: 'Bar', figma: 'White header with grey text', product: 'Grey #5e5e5e bar with white type, 4.5rem', kept: 'Product' }],
};
export default topNav;
