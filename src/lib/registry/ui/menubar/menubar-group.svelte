<script lang="ts">
	import { Menubar as MenubarPrimitive } from 'bits-ui';
	import { cn } from '#lib/utils.js';
	import { menuGroup } from '#lib/components/ui/dropdown-menu/menu.js';

	let {
		ref = $bindable(null),
		class: className,
		...restProps
	}: MenubarPrimitive.GroupProps & {
		inset?: boolean;
	} = $props();
</script>

<MenubarPrimitive.Group
	bind:ref
	data-slot="menubar-group"
	class={cn(menuGroup, className)}
	{...restProps}
/>
