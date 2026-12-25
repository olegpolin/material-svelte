<script lang="ts">
	import { Pagination as PaginationPrimitive } from 'bits-ui';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import chevronLeftIcon from '@material-symbols/svg-600/rounded/chevron_left.svg?raw';
	import { cn } from '#lib/utils.js';
	import { buttonVariants } from '../button/index.js';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: PaginationPrimitive.PrevButtonProps = $props();
</script>

{#snippet Fallback()}
	<Icon icon={chevronLeftIcon} class={cn('cn-rtl-flip size-4', className)} />
	<span>Previous</span>
{/snippet}

<PaginationPrimitive.PrevButton
	bind:ref
	aria-label="Go to previous page"
	class={cn(buttonVariants({ variant: 'text' }), 'pl-1.5!', className)}
	{...restProps}
>
	{#if children}
		{@render children?.()}
	{:else}
		{@render Fallback()}
	{/if}
</PaginationPrimitive.PrevButton>
