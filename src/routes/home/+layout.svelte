<script lang="ts">
	import { page } from '$app/state';
	import { Button } from '#lib/components/ui/button/index.js';
	import * as Toolbar from '#lib/components/ui/toolbar/index.js';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

{@render children()}

<!-- Temporary, to compare the variations. -->
<Toolbar.Root
	color="vibrant"
	aria-label="Homepage variations"
	class="fixed bottom-4 left-1/2 z-50 -translate-x-1/2"
>
	{#each [1, 2, 3, 4, 5] as variation (variation)}
		{const current = $derived(page.url.pathname === `/home/${variation}`)}
		<Button
			variant={current ? 'filled' : 'text'}
			shape={current ? 'square' : 'round'}
			size="icon-sm"
			href="/home/{variation}"
			aria-label="Variation {variation}"
			aria-current={current ? 'page' : undefined}
		>
			{variation}
		</Button>
	{/each}
</Toolbar.Root>
