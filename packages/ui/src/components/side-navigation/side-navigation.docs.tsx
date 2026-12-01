/** side-navigation: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, SECTIONS, REPORTS } from '../../../../../apps/docs/src/demo/shell';

const sideNav: DocModel = {
  id: 'side-navigation', name: 'Side navigation', level: 'organism', component: 'SideNavigation', exports: ['SideNavigation', 'SideNavSection', 'SideNavItem'], api: ['SideNavigationProps', 'SideNavSection', 'SideNavItem'],
  description: 'Sections of a settings area (neutral rail) or a report list (brand, with search and collapsible groups).',
  mui: 'List + ListItemButton + Collapse', figma: { page: 'Application navigation', note: 'Sidebar' },
  defaults: { variant: 'neutral' },
  render: p => { const reports = p.variant === 'brand'; return <div style={{ height: reports ? '26rem' : 'auto' }}><UI.SideNavigation sections={reports ? REPORTS : SECTIONS} defaultValue={reports ? 'gl' : 'vacation'} searchable={reports} {...P(p)} /></div>; },
  toProps: r => ({ ...r, sections: '{sections}', value: '{current}', onChange: '{navigate}' }),
  matrices: [{ id: 'variants', title: 'Variant × state', description: 'Hover and focus on the first unselected item.', rows: { prop: 'variant', label: 'Variant', options: [
    { value: 'neutral', label: 'Neutral', description: 'Settings rail: grey active item.' }, { value: 'brand', label: 'Brand', description: 'Reports: search, collapsible groups, blue active item with a left bar.' }] },
    cols: { kind: 'state', states: ['default', 'hover', 'focus'] } }],
  configurations: { title: 'Configurations', items: [{ label: 'Bordered rail', description: 'Settings pages: 15rem with a right border and page padding.', props: { bordered: true } }] },
  playground: [sel('variant', 'Variant', [{ value: 'neutral', label: 'Neutral' }, { value: 'brand', label: 'Brand' }]), { kind: 'toggle', prop: 'searchable', label: 'Search' }, { kind: 'toggle', prop: 'bordered', label: 'Bordered' }, { kind: 'state', label: 'State', states: ['default', 'hover', 'focus'] }],
  usage: { anatomy: [['Search', 'Optional'], ['Section title', 'Plain or a collapsible toggle'], ['Item', 'Label and optional description'], ['Active', 'Grey (neutral) or blue with a left bar (brand)']],
    when: ['Settings areas and report catalogues'], whenNot: ['Top-level product sections: use TopNavigation'], dos: ['Keep labels to the page title'], donts: ["Don't nest more than one level"],
    accessibility: ['nav with a label; the current item has aria-current="page"', 'Collapsible titles are buttons with aria-expanded'] },
  conflicts: [{ item: 'Active item', figma: 'Grey fill', product: 'Settings grey; reports #d1e0ff with a 0.1875rem blue bar', kept: 'Both, as variants' }],
};
export default sideNav;
