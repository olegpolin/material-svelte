<script lang="ts">
	import type { SVGAttributes } from 'svelte/elements';
	import { cn } from '#lib/utils.js';

	let {
		icon,
		class: className,
		...restProps
	}: SVGAttributes<SVGSVGElement> & {
		/** Source of an SVG file, imported with `?raw`. */
		icon: string;
	} = $props();

	const viewBox = $derived(icon.match(/viewBox="([^"]+)"/)?.[1]);
	const content = $derived(icon.replace(/^[^]*?<svg[^>]*>|<\/svg>\s*$/g, ''));
</script>

<svg
	{viewBox}
	fill="currentColor"
	aria-hidden="true"
	data-slot="icon"
	class={cn('size-6 shrink-0', className)}
	{...restProps}
>
	{@html content}
</svg>
