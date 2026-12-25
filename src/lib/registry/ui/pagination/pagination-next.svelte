<script lang="ts">
	import { Pagination as PaginationPrimitive } from 'bits-ui';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
	import { buttonVariants } from '#lib/components/ui/button/index.js';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: PaginationPrimitive.NextButtonProps = $props();
</script>

<PaginationPrimitive.NextButton
	bind:ref
	aria-label="Go to next page"
	class={cn(buttonVariants({ variant: 'text', size: 'sm' }), 'pr-1.5!', className)}
	{...restProps}
>
	<span class="hidden sm:block">Next</span>
	<Icon icon={chevronRightIcon} data-icon="inline-end" class="cn-rtl-flip" />
</PaginationPrimitive.NextButton>
