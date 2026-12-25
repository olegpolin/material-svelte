<script lang="ts">
	import { Separator } from '#lib/components/ui/separator/index.js';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
		children?: Snippet;
	} = $props();
</script>

<div
	bind:this={ref}
	data-slot="field-separator"
	data-content={!!children}
	class={cn(
		'-my-2 flex h-5 items-center gap-2 type-body-md text-on-surface-variant group-data-[variant=outline]/field-group:-mb-2',
		className
	)}
	{...restProps}
>
	<Separator class="w-auto flex-1" />
	{#if children}
		<span data-slot="field-separator-content">{@render children()}</span>
		<Separator class="w-auto flex-1" />
	{/if}
</div>
