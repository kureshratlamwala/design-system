/** banner: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, sel, APPEAR, W } from '../../../../../apps/docs/src/demo/feedback';

const banner: DocModel = {
  id: 'banner', name: 'Banner', level: 'molecule', component: 'Banner', exports: ['Banner', 'BannerCarousel'], api: ['BannerProps', 'BannerCarouselProps'],
  description: 'A page-level notice in a single row at the top of a page or panel, with up to two actions. BannerCarousel holds several in one slot.',
  mui: 'Custom', figma: { page: 'Alerts & notifications', node: '176:4256', note: 'Single-row alerts' },
  defaults: { appearance: 'information', title: 'Payroll for Oct 15 is due tomorrow', children: 'Approve timesheets by 5 PM PT to pay on time.' }, childrenProp: 'children',
  render: p => { const { act, dismiss, ...r } = p as { act?: boolean; dismiss?: boolean }; return W(<UI.Banner {...P(r)} actions={act ? [{ label: 'Dismiss', onClick: () => {} }, { label: 'Review', onClick: () => {}, primary: true }] : undefined} onDismiss={dismiss ? () => {} : undefined} />, 0); },
  toProps: ({ act, dismiss, ...r }) => ({ ...r, actions: act ? '{[{ label: "Review", onClick: review, primary: true }]}' : undefined, onDismiss: dismiss ? '{dismiss}' : undefined }),
  matrices: [{ id: 'appearance', title: 'Appearances', rows: { prop: 'appearance', label: 'Appearance', options: APPEAR.filter(a => a.value !== 'discovery') }, cols: { kind: 'prop', prop: 'act', label: 'Content', options: [{ value: false, label: 'Text' }, { value: true, label: 'Actions and close', props: { dismiss: true } }] } }],
  configurations: { title: 'Carousel', items: [
    { label: 'Banner carousel', description: 'Several notices in one slot; the next peeks in. Auto-advance pauses on hover and focus and is off with reduced motion.', props: {},
      render: () => W(<UI.BannerCarousel><UI.Banner title="Payroll for Oct 15 is due tomorrow" /><UI.Banner appearance="warning" title="3 employees are missing tax forms" /><UI.Banner appearance="success" title="Q3 filings submitted" /></UI.BannerCarousel>, 52),
      code: '<BannerCarousel>\n  <Banner title="…" />\n  <Banner appearance="warning" title="…" />\n</BannerCarousel>' },
  ] },
  playground: [sel('appearance', 'Appearance', APPEAR.filter(a => a.value !== 'discovery')), { kind: 'text', prop: 'title', label: 'Title' }, { kind: 'text', prop: 'children', label: 'Text' }, { kind: 'toggle', prop: 'act', label: 'Actions' }, { kind: 'toggle', prop: 'dismiss', label: 'Close button' }],
  usage: {
    anatomy: [['Icon', 'In a tinted halo'], ['Title and text', 'One or two lines'], ['Actions', 'Up to two'], ['Close', 'Optional']],
    when: ['Something about the whole page or account: deadlines, outages, missing setup'], whenNot: ['A single section: use SectionMessage'],
    dos: ['One banner per page; use BannerCarousel for more'], donts: ["Don't use banners for marketing inside payroll flows"],
    accessibility: ['Errors use role="alert"', 'The carousel has previous and next buttons and announces "2 of 3"'],
  },
};
export default banner;
