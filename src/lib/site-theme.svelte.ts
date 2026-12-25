import type { SchemeVariant } from '#lib/color-scheme.js';

/** The color scheme made on the Styles page. It applies to the whole site until the page is reloaded. */
export const siteTheme = $state({
	color: '#6750a4',
	variant: 'Tonal spot' as SchemeVariant,
	contrast: 0,
	/** Empty for the default theme. */
	css: ''
});

export async function updateSiteTheme(changes: Partial<Omit<typeof siteTheme, 'css'>> = {}) {
	Object.assign(siteTheme, changes);
	// Loaded on demand, because the color library is large.
	const { createColorScheme } = await import('#lib/color-scheme.js');
	siteTheme.css = createColorScheme(siteTheme.color, siteTheme.variant, siteTheme.contrast);
}
