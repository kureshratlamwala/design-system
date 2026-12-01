/**
 * @lumberfi/tokens
 * Single source of truth for every visual decision in Lumber UI.
 * Naming follows the Atlassian model: [category].[role].[emphasis].[state], e.g. color.background.brand.bold.hovered.
 * Values come from DESIGN.md, with the recorded overrides (payroll tables, pill lozenges, top-right toasts).
 * Components and primitives only ever reference these names; a raw hex value in product code is a defect.
 */

export interface Token { value: string; description: string; group: TokenGroup; }
export type TokenGroup = 'color' | 'elevation' | 'space' | 'radius' | 'border' | 'font' | 'size' | 'layer' | 'motion' | 'breakpoint' | 'component' | 'palette';

const T: Record<string, Token> = {};
function def(group: TokenGroup, entries: Record<string, [string, string]>) {
  for (const [name, [value, description]] of Object.entries(entries)) T[name] = { value, description, group };
}

/* ------------------------------------------------------------------ palette (reference only, never used by components) */
export const palette = {
  blue: { 25: '#f5f8ff', 50: '#eff4ff', 100: '#d1e0ff', 200: '#b2ccff', 300: '#84adff', 400: '#528bff', 500: '#2970ff', 600: '#0040c1', 700: '#00359e', 800: '#002266' },
  neutral: { 0: '#ffffff', 25: '#fcfcfd', 50: '#f8fafc', 100: '#eef2f6', 200: '#e3e8ef', 300: '#cdd5df', 400: '#9aa4b2', 500: '#697586', 600: '#4b5565', 700: '#364152', 800: '#202939', 900: '#121926', 1000: '#111927' },
  warm: { 100: '#f4f4f5' },
  red: { 25: '#fffbfa', 50: '#fef3f2', 100: '#fee4e2', 200: '#fecdca', 300: '#fda29b', 500: '#f04438', 600: '#d92d20', 700: '#b42318', 800: '#912018' },
  yellow: { 50: '#fffaeb', 200: '#fedf89', 400: '#fac515', 500: '#f79009', 600: '#dc6803', 700: '#b54708' },
  green: { 50: '#ecfdf3', 200: '#abefc6', 500: '#17b26a', 600: '#079455', 700: '#067647' },
  purple: { 50: '#f4f3ff', 200: '#d9d6fe', 500: '#7a5af8', 700: '#5925dc' },
  brand: { green: '#7AECB4', topbar: '#5e5e5e' },
  /* Decorative ramps for category badges (Figma LDS Badges: 50 fill, 200 border, 500 dot, 600 solid, 700 text) */
  'blue-light': { 50: '#f0f9ff', 200: '#b9e6fe', 500: '#0ba5ec', 600: '#0086c9', 700: '#026aa2' },
  indigo: { 50: '#eef4ff', 200: '#c7d7fe', 500: '#6172f3', 600: '#444ce7', 700: '#3538cd' },
  pink: { 50: '#fdf2fa', 200: '#fcceee', 500: '#ee46bc', 600: '#dd2590', 700: '#c11574' },
  orange: { 50: '#fef6ee', 200: '#f9dbaf', 500: '#ef6820', 600: '#e04f16', 700: '#b93815' },
  'gray-blue': { 50: '#f8f9fc', 200: '#d5d9eb', 500: '#4e5ba6', 600: '#3e4784', 700: '#363f72' },
};
for (const [ramp, steps] of Object.entries(palette)) for (const [k, v] of Object.entries(steps)) T[`palette.${ramp}.${k}`] = { value: v, description: 'Reference palette. Use a semantic token instead.', group: 'palette' };

/* ------------------------------------------------------------------ color */
def('color', {
  'color.text': ['#111927', 'Default text: body, headings, data values'],
  'color.text.subtle': ['#364152', 'Labels, secondary button text, captions at 0.75rem (AA at every size)'],
  'color.text.subtlest': ['#4b5565', 'Supporting text at 0.875rem and above'],
  'color.text.placeholder': ['#697586', 'Placeholder text in fields'],
  'color.text.disabled': ['#9aa4b2', 'Disabled text, intentionally low contrast'],
  'color.text.inverse': ['#ffffff', 'Text on bold backgrounds, top navigation and tooltips'],
  'color.text.selected': ['#0040c1', 'Text in a selected state'],
  'color.text.brand': ['#2970ff', 'Brand-coloured text, active tab label'],
  'color.text.danger': ['#b42318', 'Error text'],
  'color.text.warning': ['#b54708', 'Warning text'],
  'color.text.success': ['#067647', 'Success text'],
  'color.text.information': ['#0040c1', 'Informational text'],
  'color.text.discovery': ['#5925dc', 'Overridden or unusual items ("Different")'],
  'color.link': ['#2970ff', 'Links'],
  'color.link.pressed': ['#0040c1', 'Hovered and pressed links'],

  'color.icon': ['#4b5565', 'Default icon'],
  'color.icon.subtle': ['#697586', 'Secondary icons, field affordances'],
  'color.icon.subtlest': ['#9aa4b2', 'Tertiary icons, sort affordances'],
  'color.icon.disabled': ['#cdd5df', 'Disabled icons'],
  'color.icon.inverse': ['#ffffff', 'Icons on bold backgrounds'],
  'color.icon.brand': ['#2970ff', 'Brand and selected icons'],
  'color.icon.danger': ['#d92d20', 'Error icons, required marker, blocker flag'],
  'color.icon.warning': ['#dc6803', 'Warning icons'],
  'color.icon.success': ['#079455', 'Success icons'],
  'color.icon.information': ['#2970ff', 'Informational icons'],
  'color.icon.discovery': ['#7a5af8', 'Overridden or unusual icons'],

  'color.background.neutral': ['#eef2f6', 'Neutral fill: totals rows, tracks, segmented control'],
  'color.background.neutral.hovered': ['#e3e8ef', 'Hovered neutral fill'],
  'color.background.neutral.pressed': ['#cdd5df', 'Pressed neutral fill'],
  'color.background.neutral.subtle': ['#f8fafc', 'Table header, disabled fields, subtle hover'],
  'color.background.neutral.subtlest': ['#fcfcfd', 'Barely-there fill for example stages'],
  'color.background.input': ['#ffffff', 'Text fields, selects, checkboxes'],
  'color.background.disabled': ['#f8fafc', 'Disabled controls'],
  'color.background.selected': ['#eff4ff', 'Selected item'],
  'color.background.selected.hovered': ['#d1e0ff', 'Hovered selected item'],
  'color.background.brand.subtlest': ['#f5f8ff', 'Row hover, selected row'],
  'color.background.brand.bold': ['#2970ff', 'Primary buttons, checked controls'],
  'color.background.brand.bold.hovered': ['#0040c1', 'Hovered primary'],
  'color.background.brand.bold.pressed': ['#00359e', 'Pressed primary'],
  'color.background.brand.bold.disabled': ['#d1e0ff', 'Disabled primary'],
  'color.background.danger': ['#fef3f2', 'Error message fill'],
  'color.background.danger.bold': ['#d92d20', 'Danger button'],
  'color.background.danger.bold.hovered': ['#b42318', 'Hovered danger button'],
  'color.background.danger.bold.disabled': ['#fee4e2', 'Disabled danger button'],
  'color.background.danger.subtlest': ['#fffbfa', 'Error toast and invalid row fill'],
  'color.background.success.subtlest': ['#f6fef9', 'Success toast fill'],
  'color.background.warning': ['#fffaeb', 'Warning message fill'],
  'color.background.warning.bold': ['#fac515', 'Bold warning (dark text only)'],
  'color.background.success': ['#ecfdf3', 'Success message fill'],
  'color.background.success.bold': ['#17b26a', 'Success dots and bars'],
  'color.background.information': ['#f5f8ff', 'Information message fill'],
  'color.background.information.bold': ['#2970ff', 'Information dots and bars'],
  'color.background.discovery': ['#f4f3ff', 'Overridden or unusual fill'],
  'color.background.discovery.bold': ['#7a5af8', 'Overridden dots'],
  'color.background.inverse': ['#202939', 'Tooltips'],
  'color.background.inverse.bold': ['#111927', 'Active item of the dark segmented control (onboarding, bank accounts)'],
  'color.background.neutral.bold': ['#4b5565', 'Dark metric card gradient end'],
  'color.background.neutral.boldest': ['#202939', 'Dark metric card gradient start'],
  'color.background.topbar': ['#5e5e5e', 'Top navigation, always'], 'color.background.topbar.selected': ['#262626', 'The current section in the top navigation (solid dark pill)'],
  'color.blanket': ['rgba(17,25,39,.30)', 'Scrim behind modals and side panels'],
  'color.interaction.inverse.hovered': ['rgba(255,255,255,.10)', 'Hover and active fill on the top navigation and other dark surfaces'],

  'color.border': ['#e3e8ef', 'Default border: cards, tables, menus'],
  'color.border.bold': ['#cdd5df', 'Strong border: inputs, secondary buttons'],
  'color.border.subtle': ['#eef2f6', 'Dividers inside a surface'],
  'color.border.input.hovered': ['#9aa4b2', 'Hovered input border'],
  'color.border.focused': ['#2970ff', 'Focused input border'],
  'color.border.selected': ['#2970ff', 'Selected item border, tertiary button'],
  'color.border.brand.subtle': ['#d1e0ff', 'Selected chip border'],
  'color.border.disabled': ['#e3e8ef', 'Disabled control border'],
  'color.border.danger': ['#fecdca', 'Error message border'],
  'color.border.danger.bold': ['#fda29b', 'Invalid field border, error toast border'],
  'color.border.success.bold': ['#75e0a7', 'Success toast border'],
  'color.border.information.bold': ['#84adff', 'Information toast border'],
  'color.border.warning': ['#fedf89', 'Warning message border'],
  'color.border.success': ['#abefc6', 'Success message border'],
  'color.border.information': ['#b2ccff', 'Information message border'],
  'color.border.discovery': ['#d9d6fe', 'Overridden border'],

  'color.brand.accent': ['#7AECB4', 'Brand accent. Never a background or text colour'],
  'color.check.ink': ['#D60F00', 'Check preview ink: everything Lumber prints'],
  'color.chart.1': ['#2970ff', 'First data series'], 'color.chart.2': ['#7a5af8', 'Second data series'],
  'color.chart.3': ['#ef6820', 'Third data series'], 'color.chart.4': ['#ee46bc', 'Fourth data series'],
  'color.chart.5': ['#15b79e', 'Fifth data series (time off)'], 'color.chart.6': ['#f79009', 'Sixth data series (overtime)'],
});

def('elevation', {
  'elevation.surface': ['#ffffff', 'Cards, panels, modals, tables'],
  'elevation.surface.sunken': ['#f4f4f5', 'Page midground behind surfaces'],
  'elevation.surface.raised': ['#ffffff', 'Raised cards'],
  'elevation.surface.overlay': ['#ffffff', 'Menus, popups, modals, toasts'],
  'elevation.shadow.raised': ['0 1px 0.1875rem rgba(17,25,39,.08), 0 0.25rem 0.75rem rgba(17,25,39,.05)', 'Cards. Never stacked with more elevation'],
  'elevation.shadow.overlay': ['0 0.25rem 1rem rgba(17,25,39,.12)', 'Menus, popups, modals, side panels, toasts'],
  'elevation.shadow.sticky': ['0 0.25rem 0.25rem rgba(0,0,0,.07)', 'Sub-navigation bar and pinned table edges'],
  'elevation.shadow.thumb': ['0 1px 0.125rem rgba(17,25,39,.15)', 'Toggle thumb'],
  'elevation.shadow.xs': ['0 1px 0.125rem rgba(16,24,40,.05)', 'Buttons, inputs, toasts, alerts'],
  'elevation.shadow.sm': ['0 1px 0.1875rem rgba(16,24,40,.1), 0 1px 0.125rem rgba(16,24,40,.06)', 'Active segment, small raised surfaces'],
  'elevation.shadow.md': ['0 0.25rem 0.5rem -0.125rem rgba(16,24,40,.1), 0 0.125rem 0.25rem -0.125rem rgba(16,24,40,.06)', 'Top navigation'],
  'elevation.shadow.lg': ['0 0.75rem 1rem -0.25rem rgba(16,24,40,.08), 0 0.25rem 0.375rem -0.125rem rgba(16,24,40,.03)', 'Modals, side panels, tooltips'],
  'focus.ring': ['0 0 0 0.25rem #f5f8ff', 'Focused field ring (with the focused border)'],
  'focus.ring.danger': ['0 0 0 0.25rem #fee4e2', 'Focus ring on an invalid field'],
  'focus.outline': ['0.125rem solid #2970ff', 'Keyboard focus outline on buttons and controls (offset 0.125rem)'],
});

def('space', {
  'space.0': ['0', 'None'], 'space.025': ['0.125rem', 'Hairline offsets'], 'space.050': ['0.25rem', 'Icon to text in chips'],
  'space.075': ['0.375rem', 'Label to field'], 'space.100': ['0.5rem', 'Small gaps, icon to text in buttons'], 'space.150': ['0.75rem', 'Dense inner padding, button groups'],
  'space.200': ['1rem', 'Base gutter, stack gap'], 'space.250': ['1.25rem', 'Field stacks'], 'space.300': ['1.5rem', 'Card and modal padding'],
  'space.400': ['2rem', 'Section gap, page padding'], 'space.500': ['2.5rem', 'Large section gap'], 'space.600': ['3rem', 'Empty state padding'],
  'space.800': ['4rem', 'Page-level separation'], 'space.1000': ['5rem', 'Hero spacing'],
  /* In-between steps measured in the product (8px = 100). */
  'space.125': ['0.625rem', 'Menu, search and icon-button inner padding (10px)'], 'space.175': ['0.875rem', 'Row and field padding in panels and tables (14px)'],
  'space.225': ['1.125rem', 'Panel header bottom padding (18px)'], 'space.275': ['1.375rem', 'Panel header top padding (22px)'], 'space.350': ['1.75rem', 'Panel body top padding (28px)'], 'space.450': ['2.25rem', 'Panel body bottom padding (36px)'], 'space.700': ['3.5rem', 'Boxed empty state padding (56px)'],
  /* Border compensation: a standard step minus or plus a 1px border, so bordered and borderless items line up. */
  'space.0125': ['0.0625rem', '1px nudge: optical alignment, outline offsets'], 'space.0375': ['0.1875rem', '3px: 4px minus a border; dot rings, chip padding'],
  'space.0625': ['0.3125rem', '5px: 6px minus a border (small badge and chip padding)'], 'space.0875': ['0.4375rem', '7px: 8px minus a border (badge and chip padding)'],
  'space.1125': ['0.5625rem', '9px: 10px minus a border (large badge padding, md buttons)'], 'space.1375': ['0.6875rem', '11px: 12px minus a border (badge and button padding)'], 'space.1875': ['0.9375rem', '15px: 16px minus a border (tinted card header)'],
});

def('radius', {
  'radius.xsmall': ['0.125rem', 'Focus outlines inside controls'], 'radius.small': ['0.25rem', 'Checkboxes, count badges'], 'radius.small-medium': ['0.375rem', 'Nav items, segments, menu items'],
  'radius.medium': ['0.5rem', 'Buttons, fields, menus, tooltips'], 'radius.large': ['0.75rem', 'Cards, modals, toasts, section messages, table containers'],
  'radius.xlarge': ['1rem', 'Large modals (employee picker)'], 'radius.xxlarge': ['1.25rem', 'Large cards, sheets'], 'radius.full': ['100rem', 'Lozenges, tags, badges, avatars, toggles (fully round)'],
});

def('border', {
  'border.width': ['1px', 'Default border'], 'border.width.medium': ['0.09375rem', 'Dashed empty-state border, step dots, avatar rings (1.5px)'], 'border.width.indicator': ['0.1875rem', 'Tab underline, ring shadows (3px)'], 'border.width.selected': ['0.125rem', 'Active tab underline, selected state'], 'border.width.focused': ['0.125rem', 'Focus outline'],
});

const SANS = '"Inter", "Helvetica Neue", Arial, sans-serif';
def('font', {
  'font.family.sans': [SANS, 'All UI text'],
  'font.family.mono': ['"JetBrains Mono", ui-monospace, Menlo, monospace', 'Code, identifiers'],
  'font.weight.regular': ['400', 'Body'], 'font.weight.medium': ['500', 'Labels, data values'], 'font.weight.semibold': ['600', 'Headings, buttons, emphasis'],
  'font.letter-spacing': ['-0.02em', 'Universal tracking'],
  'font.letter-spacing.caps': ['0.04em', 'Uppercase labels and figures (section heads, cheque numbers, logo text)'], 'font.letter-spacing.caps-wide': ['0.06em', 'Small uppercase section heads in menus'],
  'font.size.3xs': ['0.5625rem', 'Printed labels on the cheque preview'], 'font.size.2xs': ['0.625rem', 'Avatar initials (xs)'], 'font.size.xs': ['0.75rem', 'Captions, small badges'],
  'font.size.sm': ['0.8125rem', 'Option meta, secondary lines'], 'font.size.md': ['0.875rem', 'Body, controls'], 'font.size.lg': ['1rem', 'Large body, md controls'],
  'font.size.xl': ['1.125rem', 'Modal titles, large avatars'], 'font.size.2xl': ['1.25rem', 'Section titles'], 'font.size.3xl': ['1.375rem', 'Signature on the cheque preview'],
  'font.line-height.badge': ['1.125rem', 'Badge text line (sm)'], 'font.line-height.none': ['1', 'Single-line badges and icons'], 'font.line-height.tight': ['1.2', 'Headings, figures'], 'font.line-height.snug': ['1.3', 'Captions, card titles'],
  'font.line-height.compact': ['1.35', 'Two-line cells and options'], 'font.line-height.body': ['1.4', 'Body text'], 'font.line-height.comfortable': ['1.45', 'Descriptions and messages'], 'font.line-height.relaxed': ['1.5', 'Long text, text areas'],
  'font.line-height.sm': ['1.25rem', 'Buttons and badges at 0.875rem'], 'font.line-height.md': ['1.5rem', 'Buttons at 1rem (lg, xl)'],
  'font.size.4xs': ['0.5rem', 'Avatar initials inside badges; cheque fine print'],
  'font.heading.xlarge': [`600 1.875rem/2.375rem ${SANS}`, 'Top-level and settings page titles (Heading/SB-30)'],
  'font.heading.large': [`600 1.5rem/1.2 ${SANS}`, 'Page titles, side panel titles (Heading/SB-24)'],
  'font.heading.medium': [`600 1.25rem/1.3 ${SANS}`, 'Section titles (Heading/SB-20)'],
  'font.heading.modal': [`600 1.125rem/1.4 ${SANS}`, 'Modal titles (Heading/SB-18)'],
  'font.heading.small': [`600 1rem/1.25 ${SANS}`, 'Section and card titles (Heading/SB-16)'],
  'font.heading.xsmall': [`600 0.875rem/1.4 ${SANS}`, 'Sub-section labels, table headers (Body/SB-14)'],
  'font.body.large': [`400 1rem/1.4 ${SANS}`, 'Long-form body'],
  'font.body': [`400 0.875rem/1.4 ${SANS}`, 'Default body'],
  'font.body.medium': [`500 0.875rem/1.4 ${SANS}`, 'Data values, labels (Body/MED-14)'],
  'font.body.small': [`500 0.75rem/1.3 ${SANS}`, 'Metadata, timestamps, helper (Caption/MED-12)'],
  'font.metric.large': [`600 1.5rem/1.2 ${SANS}`, 'Headline amounts on metric cards'],
  'font.metric.medium': [`600 1rem/1.3 ${SANS}`, 'Totals'],
  'font.code': ['400 0.7812rem/1.6 "JetBrains Mono", ui-monospace, Menlo, monospace', 'Code'],
});

def('size', {
  'size.control': ['2.5rem', 'Buttons (md)'], 'size.control.compact': ['2.25rem', 'Buttons (sm), dense toolbars'], 'size.control.xsmall': ['2rem', 'Buttons (xs), in-table actions'], 'size.control.large': ['2.75rem', 'Buttons (lg), touch target'], 'size.control.xlarge': ['3rem', 'Buttons (xl), prominent CTAs'],
  'size.field.large': ['3rem', 'Prominent modal fields'], 'size.field': ['2.5rem', 'Text fields and selects (md)'], 'size.field.compact': ['2.25rem', 'Fields in filter bars and table cells'],
  'size.row': ['3.5rem', 'Table rows and headers'], 'size.row.compact': ['2.75rem', 'Compact table rows'],
  'size.topbar': ['4.5rem', 'Top navigation'], 'size.icon.small': ['1rem', 'Inline icons'], 'size.icon.medium': ['1.25rem', 'Icons in controls'], 'size.icon.large': ['1.5rem', 'Standalone icons'],
  'size.modal.small': ['30rem', 'Confirmations'], 'size.modal.medium': ['37.5rem', 'Forms'], 'size.modal.large': ['50rem', 'Review tables'], 'size.modal.xlarge': ['60rem', 'Pickers, wide review'], 'size.modal.max-height': ['50rem', 'Modal height cap'],
  'size.panel.small': ['25%', 'Summary, history, filters (share of the screen)'], 'size.panel.medium': ['50%', 'Employee and record detail'], 'size.panel.large': ['75%', 'Editing: earnings, timesheets (payroll V3)'], 'size.panel.small.min': ['22.5rem', 'Smallest sm panel'], 'size.panel.medium.min': ['37.5rem', 'Smallest md panel'],
  'size.control.xxsmall': ['1.75rem', 'Tags, status buttons, number steppers, attached icon buttons (28px)'],
  'size.icon.xsmall': ['0.875rem', 'Icons in tags and checkboxes (14px)'], 'size.dot': ['0.625rem', 'Timeline and legend dots'], 'size.dot.small': ['0.5rem', 'Status dots in tags and segments'],
  'size.menu.min': ['12.5rem', 'Narrowest menu, step label, filter value'], 'size.popover': ['20rem', 'Popovers, toolbar and filter search fields'],
  'size.tooltip.max': ['21.25rem', 'Widest tooltip'], 'size.prose': ['45rem', 'Longest line for descriptions'], 'size.prose.narrow': ['26.25rem', 'Empty state description'],
  'size.toast': ['33.5rem', 'Toast width'], 'size.settings.label': ['17.5rem', 'Settings label column'], 'size.settings.fields': ['51.75rem', 'Settings field column (max)'], 'size.settings.nav': ['15rem', 'Settings side navigation'], 'size.sidenav': ['17.5rem', 'Reports side navigation'], 'size.settings.page': ['87.5rem', 'Settings content width'],
});

def('layer', {
  'layer.sticky': ['20', 'Sticky headers and columns'], 'layer.topbar': ['30', 'Top navigation'], 'layer.dropdown': ['65', 'Menus, selects, popups: above modals and side panels, which they open inside'],
  'layer.blanket': ['50', 'Scrim and side panels'], 'layer.modal': ['60', 'Modal dialogs'], 'layer.toast': ['70', 'Toasts'], 'layer.tooltip': ['80', 'Tooltips'],
});

def('motion', {
  'motion.duration.fast': ['120ms', 'Hover, colour'], 'motion.duration.slower': ['480ms', 'Carousel slides'], 'motion.duration.medium': ['160ms', 'Popups, modals'], 'motion.duration.slow': ['220ms', 'Side panels'],
  'motion.easing.standard': ['cubic-bezier(.2,0,0,1)', 'Most motion'], 'motion.easing.panel': ['cubic-bezier(.32,.72,0,1)', 'Side panels'],
});

/* ------------------------------------------------------------------ component
   Geometry that belongs to one component and to no scale. Named component.<name>.<part>; change it here, never in the theme. */
def('component', {
  'component.accordion.head': ['3.25rem', 'Accordion list header height (actions slot aligns to it)'], 'component.accordion.head.cards': ['4rem', 'Accordion card header height'],
  'component.accordion.actions.reserve': ['12rem', 'Header space kept clear for the actions slot'],
  'component.calendar.cell': ['6.75rem', 'Month calendar day cell height'], 'component.calendar.title': ['10rem', 'Month calendar title column'],
  'component.calendar.event.radius': ['0.3125rem', 'Event bar radius'],
  'component.chip-toggle.min': ['3.75rem', 'Narrowest chip toggle'], 'component.donut.legend': ['16rem', 'Donut legend column'],
  'component.notification-center.width': ['25rem', 'Notification centre width'], 'component.notification-center.max-height': ['40rem', 'Notification centre height cap'],
  'component.picker.width': ['18.5rem', 'Date picker calendar width'], 'component.picker.shortcuts': ['9rem', 'Date range shortcuts column'], 'component.picker.clock': ['10rem', 'Time picker column width'],
  'component.textarea.min': ['5.5rem', 'Text area minimum height'], 'component.toolbar.min': ['3.75rem', 'Table toolbar minimum height'],
  'component.form-section.label': ['12rem', 'Stacked form section label column'], 'component.form-section.split': ['40rem', 'Container width where a form section splits into label and fields'],
  'component.detail-list.label': ['12rem', 'Detail list label column (default)'], 'component.metric.min': ['13rem', 'Narrowest metric card: a seven-figure amount stays on one line'],
  'component.subnav.max': ['92.5rem', 'Sub-navigation content width'], 'component.pagination.split': ['36rem', 'Container width where pagination stacks'],
  'component.topnav.collapse.sm': ['36rem', 'Top nav collapse threshold (sm)'], 'component.topnav.collapse.md': ['56rem', 'Top nav collapse threshold (md)'], 'component.topnav.collapse.lg': ['76rem', 'Top nav collapse threshold (lg)'],
  'component.carousel.slide': ['87%', 'Banner carousel slide width (the next slide peeks in)'], 'component.avatar.status': ['28%', 'Avatar status dot, share of the avatar'],
  'component.check.width': ['18.75rem', 'Cheque signature line'], 'component.check.bank.left': ['21.25rem', 'Cheque: bank block left'], 'component.check.bank.top': ['1.75rem', 'Cheque: bank block top'],
  'component.check.date.right': ['12.5rem', 'Cheque: date right'], 'component.check.amount.top': ['4.875rem', 'Cheque: date and amount top'], 'component.check.words.top': ['8.25rem', 'Cheque: amount in words top'],
  'component.check.payee.top': ['10.5rem', 'Cheque: payee top'], 'component.check.payee.label': ['3.625rem', 'Cheque: payee label width'], 'component.check.memo.top': ['14.75rem', 'Cheque: memo top'],
  'component.check.sig.top': ['13.375rem', 'Cheque: signature top'], 'component.check.amount.size': ['0.9375rem', 'Cheque: amount figure size'],
  'component.badge.count.sm': ['1.375rem', 'Count badge height (sm)'], 'component.badge.count.md': ['1.5rem', 'Count badge height (md)'], 'component.badge.count.lg': ['1.75rem', 'Count badge height (lg)'],
  'component.select.end': ['2.75rem', 'Room for the chevron and clear buttons at the end of a select'],
  'component.filters-panel.rail': ['16.25rem', 'Filters panel category rail width'],
  'component.calendar.event.size': ['0.6875rem', 'Event bar text size'],
});

/* Breakpoints are mobile-first minimums, evaluated against the nearest query container (see primitives/responsive.ts).
   Responsive props use the short keys sm / md / lg / xl. */
def('breakpoint', { 'breakpoint.small': ['40rem', 'sm: large phones, medium modals, split views'], 'breakpoint.medium': ['60rem', 'md: tablets; Page collapses side navigation below this'], 'breakpoint.large': ['80rem', 'lg: laptops'], 'breakpoint.xlarge': ['100rem', 'xl: wide desktops'] });

export const tokens = T;
export const cssVar = (name: string) => `--lds-${name.replace(/\./g, '-')}`;
/** var() reference for a token name. Primitives use this so only token names can reach CSS. */
export const token = (name: string) => `var(${cssVar(name)})`;
export const tokenNames = (group: TokenGroup) => Object.keys(T).filter(k => T[k].group === group);

export function tokensCss(): string {
  return `:root {\n${Object.entries(T).map(([k, v]) => `  ${cssVar(k)}: ${v.value};`).join('\n')}\n}\n`;
}
export default tokens;
