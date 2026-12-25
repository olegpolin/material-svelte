<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';
	import {
		circle,
		clover8Leaf,
		cookie12Sided,
		cookie6Sided,
		cookie9Sided,
		sunny
	} from '#lib/registry/lib/shapes.js';
	import { Button } from '#lib/components/ui/button/index.js';

	const shapes = [cookie12Sided, sunny, cookie6Sided, circle, cookie9Sided, clover8Leaf];
	let step = $state(0);

	$effect(() => {
		if (prefersReducedMotion.current) return;
		const interval = setInterval(() => step++, 2000);
		return () => clearInterval(interval);
	});
</script>

<div class="flex flex-1 items-center justify-center overflow-hidden px-4 py-8">
	<div
		class="relative grid aspect-square w-full max-w-[clamp(36rem,100svh-8rem,46rem)] place-items-center"
	>
		<div
			class="absolute -inset-4 bg-primary transition-[clip-path,rotate] spring-slow sm:inset-0"
			style:clip-path={shapes[step % shapes.length]}
			style:rotate="{step * 30}deg"
		></div>
		<div
			class="relative flex max-w-120 flex-col items-center gap-6 px-10 text-center text-on-primary"
		>
			<h1
				class="type-display-sm type-emphasized text-balance sm:type-display-lg sm:type-emphasized"
			>
				Material 3 Expressive for Svelte
			</h1>
			<p class="hidden type-title-lg text-balance sm:block">
				Every shadcn-svelte component, in Google's latest design. The code is yours.
			</p>
			<Button variant="tonal" size="md" href="/docs/installation">Get started</Button>
		</div>
	</div>
</div>
