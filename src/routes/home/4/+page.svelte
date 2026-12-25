<script lang="ts">
	import * as shapes from '#lib/registry/lib/shapes.js';
	import { Button } from '#lib/components/ui/button/index.js';

	const names = Object.keys(shapes) as (keyof typeof shapes)[];
	const colors = [
		'bg-primary',
		'bg-primary-container',
		'bg-secondary-container',
		'bg-tertiary-container',
		'bg-primary-fixed-dim',
		'bg-tertiary'
	];

	// Steps that skip around the lists, so that neighbors look different.
	let tiles = $state(
		Array.from({ length: 160 }, (_, i) => ({ shape: i * 11, color: i * 7 + (i >> 3) }))
	);

	function morph(index: number) {
		tiles[index].shape += 1;
		tiles[index].color += 1;
	}
</script>

<div class="relative mx-2 flex min-h-144 flex-1 overflow-hidden rounded-3xl bg-surface lg:mx-4">
	<div
		class="absolute inset-0 grid grid-cols-[repeat(auto-fill,minmax(5rem,1fr))] content-start gap-3 p-3 sm:grid-cols-[repeat(auto-fill,minmax(6.5rem,1fr))]"
		aria-hidden="true"
	>
		{#each tiles as tile, i (i)}
			<div
				role="presentation"
				class={[
					'aspect-square transition-[clip-path,background-color] spring-slow',
					colors[tile.color % colors.length]
				]}
				style:clip-path={shapes[names[tile.shape % names.length]]}
				onpointerenter={() => morph(i)}
			></div>
		{/each}
	</div>
	<div
		class="relative m-auto flex max-w-2xl flex-col items-center gap-6 rounded-4xl bg-surface-container p-8 text-center shadow-md max-sm:mx-6 sm:p-14"
	>
		<h1 class="type-display-sm type-emphasized text-balance sm:type-display-lg sm:type-emphasized">
			Components with character
		</h1>
		<p class="type-title-lg text-balance text-on-surface-variant">
			Material 3 Expressive for Svelte, built on shadcn-svelte.
		</p>
		<div class="flex flex-wrap justify-center gap-2">
			<Button size="md" href="/docs/installation">Get started</Button>
			<Button size="md" variant="tonal" href="/docs/components">Components</Button>
		</div>
	</div>
</div>
