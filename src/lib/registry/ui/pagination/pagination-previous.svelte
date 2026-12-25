<script lang="ts">
	import { Pagination as PaginationPrimitive } from 'bits-ui';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import chevronLeftIcon from '@material-symbols/svg-600/rounded/chevron_left.svg?raw';
	import { buttonVariants } from '#lib/components/ui/button/index.js';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: PaginationPrimitive.PrevButtonProps = $props();
</script>

<PaginationPrimitive.PrevButton
	bind:ref
	aria-label="Go to previous page"
	class={cn(buttonVariants({ variant: 'text', size: 'sm' }), 'pl-1.5!', className)}
	{...restProps}
>
	<Icon icon={chevronLeftIcon} data-icon="inline-start" class="cn-rtl-flip" />
	<span class="hidden sm:block">Previous</span>
</PaginationPrimitive.PrevButton>
