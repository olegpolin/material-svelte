<script lang="ts">
	import menuIcon from '@material-symbols/svg-600/rounded/menu.svg?raw';
	import menuOpenIcon from '@material-symbols/svg-600/rounded/menu_open.svg?raw';
	import type { ComponentProps } from 'svelte';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import { useSidebar } from './context.svelte.js';

	let {
		ref = $bindable(null),
		class: className,
		onclick,
		...restProps
	}: ComponentProps<typeof Button> & {
		onclick?: (e: MouseEvent) => void;
	} = $props();

	const sidebar = useSidebar();
</script>

<Button
	bind:ref
	data-sidebar="trigger"
	data-slot="sidebar-trigger"
	variant="text"
	size="icon-sm"
	class={className}
	type="button"
	onclick={(e) => {
		onclick?.(e);
		sidebar.toggle();
	}}
	{...restProps}
>
	<Icon
		icon={sidebar.open && !sidebar.isMobile ? menuOpenIcon : menuIcon}
		class="rtl:-scale-x-100"
	/>
	<span class="sr-only">Toggle Sidebar</span>
</Button>
