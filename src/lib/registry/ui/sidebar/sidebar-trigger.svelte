<script lang="ts">
	import { Icon } from '#lib/components/ui/icon/index.js';
	import leftPanelOpenIcon from '@material-symbols/svg-600/rounded/left_panel_open.svg?raw';
	import { Button } from '#lib/components/ui/button/index.js';
	import { cn } from '#lib/utils.js';
	import { useSidebar } from './context.svelte.js';
	import type { ComponentProps } from 'svelte';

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
	class={cn(className)}
	type="button"
	onclick={(e) => {
		onclick?.(e);
		sidebar.toggle();
	}}
	{...restProps}
>
	<Icon icon={leftPanelOpenIcon} class="cn-rtl-flip" />
	<span class="sr-only">Toggle Sidebar</span>
</Button>
