<script lang="ts">
	import { Icon } from '#lib/components/ui/icon/index.js';
	import moreHorizIcon from '@material-symbols/svg-600/rounded/more_horiz.svg?raw';
	import { cn, type WithElementRef, type WithoutChildren } from '#lib/utils.js';
	import type { HTMLAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithoutChildren<WithElementRef<HTMLAttributes<HTMLSpanElement>>> = $props();
</script>

<span
	bind:this={ref}
	data-slot="breadcrumb-ellipsis"
	role="presentation"
	aria-hidden="true"
	class={cn('flex size-5 items-center justify-center [&>svg]:size-4', className)}
	{...restProps}
>
	<Icon icon={moreHorizIcon} />
	<span class="sr-only">More</span>
</span>
