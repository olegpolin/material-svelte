<script lang="ts">
	import { Menubar as MenubarPrimitive } from 'bits-ui';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
	import { cn, type WithoutChild } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		inset = undefined,
		children,
		...restProps
	}: WithoutChild<MenubarPrimitive.SubTriggerProps> & {
		inset?: boolean;
	} = $props();
</script>

<MenubarPrimitive.SubTrigger
	bind:ref
	data-slot="menubar-sub-trigger"
	data-inset={inset}
	class={cn(
		"flex cursor-default items-center gap-1.5 rounded-md px-1.5 py-1 text-sm outline-none select-none focus:bg-accent focus:text-accent-foreground data-inset:pl-7 data-open:bg-accent data-open:text-accent-foreground [&_svg:not([class*='size-'])]:size-4",
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<Icon icon={chevronRightIcon} class="cn-rtl-flip ml-auto size-4" />
</MenubarPrimitive.SubTrigger>
