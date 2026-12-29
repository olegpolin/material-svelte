import type { SchemeVariant } from '#lib/color-scheme.js';

const defaults = { color: '#6750a4', variant: 'Tonal spot' as SchemeVariant, contrast: 0 };

/** The color scheme made on the Styles page. It applies to the whole site until the page is reloaded. */
export const siteTheme = $state({
  ...defaults,
  /** Empty for the default theme. */
  css: '',
});

export async function updateSiteTheme(changes: Partial<typeof defaults>) {
  Object.assign(siteTheme, changes);
  // Loaded on demand, because the color library is large.
  const { createColorScheme } = await import('#lib/color-scheme.js');
  const { color, variant, contrast } = siteTheme;
  // The default theme is Google's baseline scheme, which the generated one only comes close to.
  const isDefault =
    color === defaults.color && variant === defaults.variant && contrast === defaults.contrast;
  siteTheme.css = isDefault ? '' : createColorScheme(color, variant, contrast);
}
