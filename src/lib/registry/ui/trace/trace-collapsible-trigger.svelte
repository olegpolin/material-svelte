<script lang="ts">
	import * as Collapsible from '#lib/components/ui/collapsible/index.js';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
	import { cn, type WithoutChild } from '#lib/utils.js';
	import TraceIcon from './trace-icon.svelte';
	import type { Collapsible as CollapsiblePrimitive } from 'bits-ui';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithoutChild<CollapsiblePrimitive.TriggerProps> = $props();
</script>

<Collapsible.Trigger
	bind:ref
	data-slot="trace-collapsible-trigger"
	class={cn(
		'group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center gap-1 rounded-md text-left text-muted-foreground transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 has-[[data-status=error]]:text-destructive',
		className
	)}
	{...restProps}
>
	{@render children?.()}
	<TraceIcon class="transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90">
		<Icon icon={chevronRightIcon} />
	</TraceIcon>
</Collapsible.Trigger>
