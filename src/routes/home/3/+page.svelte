<script lang="ts">
	import {
		clover4Leaf,
		cookie7Sided,
		cookie9Sided,
		flower,
		gem,
		pill,
		sunny
	} from '#lib/registry/lib/shapes.js';
	import { siteTheme, updateSiteTheme } from '#lib/site-theme.svelte.js';
	import { Button } from '#lib/components/ui/button/index.js';
	import Phone from './phone.svelte';

	const colors = [
		{ name: 'Purple', color: '#6750a4', shape: cookie9Sided },
		{ name: 'Red', color: '#b33b15', shape: sunny },
		{ name: 'Yellow', color: '#c49a00', shape: flower },
		{ name: 'Green', color: '#3a7d2c', shape: clover4Leaf },
		{ name: 'Teal', color: '#006a6a', shape: gem },
		{ name: 'Blue', color: '#2f6bcc', shape: cookie7Sided },
		{ name: 'Pink', color: '#b0227a', shape: pill }
	];
</script>

<div
	class="mx-2 grid flex-1 items-center gap-12 overflow-hidden rounded-3xl bg-primary-container px-6 py-14 text-on-primary-container transition-colors effects-slow sm:px-12 lg:mx-4 lg:grid-cols-[1fr_auto] lg:gap-20 lg:px-20 lg:py-12"
>
	<div class="flex flex-col items-start gap-8">
		<h1 class="type-display-md type-emphasized lg:text-7xl lg:leading-20">
			Pick a color.<br />Get a design system.
		</h1>
		<div
			class="flex flex-wrap gap-2 rounded-4xl bg-surface p-3 sm:gap-3"
			role="group"
			aria-label="Color"
		>
			{#each colors as { name, color, shape } (color)}
				<button
					type="button"
					aria-label={name}
					aria-pressed={color === siteTheme.color}
					class="group cursor-pointer rounded-full p-1 focus-ring"
					onclick={() => updateSiteTheme({ color, variant: 'Vibrant' })}
				>
					<span
						class="block size-12 transition-[scale,rotate] spring group-hover:scale-110 group-active:scale-90 group-aria-pressed:rotate-45 sm:size-16"
						style:background={color}
						style:clip-path={shape}
					></span>
				</button>
			{/each}
		</div>
		<p class="max-w-lg type-title-lg text-balance">
			Material 3 Expressive for Svelte, built on shadcn-svelte. Every component follows your color,
			in light and dark.
		</p>
		<div class="flex flex-wrap gap-2">
			<Button size="md" href="/docs/installation">Get started</Button>
			<Button size="md" variant="text" href="/styles">Open the theme builder</Button>
		</div>
	</div>
	<Phone />
</div>
