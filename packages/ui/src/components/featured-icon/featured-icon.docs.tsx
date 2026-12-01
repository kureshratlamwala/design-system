/** featured-icon: documentation model (examples, states, playground, usage). Docs only; not part of the package. */
import * as UI from '../..';
import type { DocModel } from '../../../../../apps/docs/src/doc-kit/model';
import { P, TONES, sel } from '../../../../../apps/docs/src/demo/atoms';

const featuredIcon: DocModel = {
  id: 'featured-icon', name: 'Featured icon', level: 'atom', component: 'FeaturedIcon', exports: ['FeaturedIcon'], api: ['FeaturedIconProps'],
  description: 'A featured icon emphasises a status: ring for alerts and toasts, tile for modal headers and empty states.', mui: 'Custom', defaults: { icon: 'info', tone: 'information', variant: 'ring' },
  render: p => <span style={{ padding: '0.75rem', display: 'inline-flex' }}><UI.FeaturedIcon {...P(p)} /></span>,
  matrices: [{ id: 'tones', title: 'Tone × variant', rows: { prop: 'tone', label: 'Tone', options: TONES }, cols: { kind: 'prop', prop: 'variant', label: 'Variant', options: [{ value: 'ring', label: 'Ring' }, { value: 'tile', label: 'Tile' }] } }],
  playground: [sel('tone', 'Tone', TONES), sel('variant', 'Variant', [{ value: 'ring', label: 'Ring' }, { value: 'tile', label: 'Tile' }]), { kind: 'icon', prop: 'icon', label: 'Icon' }],
  usage: { anatomy: [['Ring', '1.25rem glyph with two faint rings'], ['Tile', '2.75rem tinted circle with a halo']], when: ['Inside section messages, toasts, banners, modal headers, empty states'], dos: ['Match the tone to the message'], donts: ['Decoration in body content'], accessibility: ['Decorative; the message text carries meaning'] },
};
export default featuredIcon;
