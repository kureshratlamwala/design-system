/** Token unions accepted by primitives. Anything else (hex, px) is a type error. */
export type Space = 'space.0' | 'space.025' | 'space.050' | 'space.075' | 'space.100' | 'space.150' | 'space.200' | 'space.250' | 'space.300' | 'space.400' | 'space.500' | 'space.600' | 'space.800' | 'space.1000';
export type BackgroundColor =
  | 'elevation.surface' | 'elevation.surface.sunken' | 'elevation.surface.raised' | 'elevation.surface.overlay'
  | 'color.background.neutral' | 'color.background.neutral.hovered' | 'color.background.neutral.subtle' | 'color.background.neutral.subtlest'
  | 'color.background.input' | 'color.background.disabled' | 'color.background.selected' | 'color.background.brand.subtlest' | 'color.background.brand.bold'
  | 'color.background.danger' | 'color.background.warning' | 'color.background.success' | 'color.background.information' | 'color.background.discovery'
  | 'color.background.inverse' | 'color.background.topbar';
export type BorderColor = 'color.border' | 'color.border.bold' | 'color.border.subtle' | 'color.border.selected' | 'color.border.brand.subtle' | 'color.border.danger' | 'color.border.warning' | 'color.border.success' | 'color.border.information' | 'color.border.discovery';
export type TextColor = 'color.text' | 'color.text.subtle' | 'color.text.subtlest' | 'color.text.placeholder' | 'color.text.disabled' | 'color.text.inverse' | 'color.text.selected' | 'color.text.brand' | 'color.text.danger' | 'color.text.warning' | 'color.text.success' | 'color.text.information' | 'color.text.discovery' | 'color.link';
export type Radius = 'radius.xsmall' | 'radius.small' | 'radius.medium' | 'radius.large' | 'radius.xlarge' | 'radius.xxlarge' | 'radius.full';
export type Shadow = 'elevation.shadow.raised' | 'elevation.shadow.overlay';
export const v = (token: string) => `var(--lds-${token.replace(/\./g, '-')})`;

/**
 * Drop undefined and empty entries from an inline style object. React writes undefined keys as '',
 * and an empty longhand (paddingInlineStart) after its shorthand (paddingInline) erases the shorthand.
 */
export function cleanStyle<T extends object>(s: T): T {
  const out = {} as Record<string, unknown>;
  for (const [k, val] of Object.entries(s)) if (val !== undefined && val !== null && val !== '' && val !== false) out[k] = val;
  return out as T;
}
