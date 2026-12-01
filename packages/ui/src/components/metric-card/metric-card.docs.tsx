/** metric-card: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel } from '../../../../../apps/docs/src/demo/feedback';

const metricCard: DocModel = {
  id: 'metric-card', name: 'Metric card', level: 'molecule', component: 'MetricCard', exports: ['MetricCard', 'MetricCardGroup'], api: ['MetricCardProps', 'MetricCardGroupProps'],
  description: 'One figure with its label, note and trend. Rows of cards wrap on narrow screens. One dark card per row may lead.',
  mui: 'Custom (card)', figma: { page: 'Metrics', node: '185:279' },
  defaults: { label: 'Gross pay', value: '$248,310.50', note: 'before taxes and deductions', appearance: 'default' },
  render: p => { const { tr, ...r } = p as { tr?: boolean }; return <div style={{ width: '18rem' }}><UI.MetricCard {...P(r)} trend={tr ? { value: '12%', direction: 'up', label: 'vs last period' } : undefined} /></div>; },
  toProps: ({ tr, ...r }) => ({ ...r, trend: tr ? '{{ value: "12%", direction: "up", label: "vs last period" }}' : undefined }),
  matrices: [{ id: 'appearance', title: 'Appearance × content', rows: { prop: 'appearance', label: 'Appearance', options: [{ value: 'default', label: 'Default' }, { value: 'dark', label: 'Dark', description: 'The headline figure; once per row.' }] },
    cols: { kind: 'prop', prop: 'tr', label: 'Content', options: [{ value: false, label: 'Note' }, { value: true, label: 'Trend (Figma)' }, { value: 'loading', label: 'Loading', props: { isLoading: true, tr: false } }] } }],
  configurations: { title: 'Configurations', items: [
    { label: 'Icon and footer', description: 'Figma featured icon and "View report".', props: { icon: 'bar-chart', footer: <UI.Button hierarchy="link-color" size="sm" trailingIcon="arrow-right">View report</UI.Button> }, code: '<MetricCard icon="bar-chart" footer={<Button hierarchy="link-color">View report</Button>} … />' },
    { label: 'Info tooltip', description: 'Explains how the figure is calculated.', props: { info: 'Sum of regular, overtime and bonus earnings.' } },
    { label: 'Clickable', description: 'The whole card opens detail.', props: { onClick: () => {} }, code: '<MetricCard onClick={openDetail} … />' },
    { label: 'Group', description: 'MetricCardGroup wraps below 13rem per card.', props: {}, render: () => <div style={{ width: '56rem' }}><UI.MetricCardGroup label="Payroll totals"><UI.MetricCard appearance="dark" label="Estimated gross pay" value="$248,310.50" /><UI.MetricCard label="Employees" value="312" /><UI.MetricCard label="Hours" value="12,480.5" trend={{ value: '3%', direction: 'down', label: 'vs last period' }} /></UI.MetricCardGroup></div>, code: '<MetricCardGroup label="Payroll totals">…</MetricCardGroup>' },
  ] },
  playground: [{ kind: 'text', prop: 'label', label: 'Label' }, { kind: 'text', prop: 'value', label: 'Value' }, { kind: 'text', prop: 'note', label: 'Note' }, sel('appearance', 'Appearance', [{ value: 'default', label: 'Default' }, { value: 'dark', label: 'Dark' }]), { kind: 'toggle', prop: 'tr', label: 'Trend' }, { kind: 'icon', prop: 'icon', label: 'Icon' }, { kind: 'toggle', prop: 'isLoading', label: 'Loading' }],
  usage: { anatomy: [['Icon', 'Optional featured tile'], ['Label', '1rem, with optional info'], ['Value', '1.5rem semibold, tabular'], ['Trend or note', 'Badge + comparison'], ['Footer', 'Optional link']],
    when: ['Key totals above a table or report'], whenNot: ['Many small numbers: use DetailList strip'],
    dos: ['Format values with formatCurrency / formatHours', 'Mark falling figures that are good with upIsBad'], donts: ["Don't use more than one dark card per row"], accessibility: ['Trends are named "Up 12%"; clickable cards are buttons'] },
  conflicts: [{ item: 'Charts', figma: 'Sparklines and mini charts in cards', product: 'Not in the prototypes', kept: 'Deferred to the charts batch' }],
};
export default metricCard;
