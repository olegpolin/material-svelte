<script lang="ts">
	import { Select as SelectPrimitive } from 'bits-ui';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import keyboardArrowUpIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_up.svg?raw';
	import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: WithoutChildrenOrChild<SelectPrimitive.ScrollUpButtonProps> = $props();
</script>

<SelectPrimitive.ScrollUpButton
	bind:ref
	data-slot="select-scroll-up-button"
	class={cn(
		"z-10 flex cursor-default items-center justify-center bg-popover py-1 [&_svg:not([class*='size-'])]:size-4",
		className
	)}
	{...restProps}
>
	<Icon icon={keyboardArrowUpIcon} />
</SelectPrimitive.ScrollUpButton>
