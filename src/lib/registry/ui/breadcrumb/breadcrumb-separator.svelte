<script lang="ts">
	import { Icon } from '#lib/components/ui/icon/index.js';
	import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
	import { cn, type WithElementRef } from '#lib/utils.js';
	import type { HTMLLiAttributes } from 'svelte/elements';

	let {
		ref = $bindable(null),
		class: className,
		children,
		...restProps
	}: WithElementRef<HTMLLiAttributes> = $props();
</script>

<li
	bind:this={ref}
	data-slot="breadcrumb-separator"
	role="presentation"
	aria-hidden="true"
	class={cn('[&>svg]:size-3.5', className)}
	{...restProps}
>
	{#if children}
		{@render children?.()}
	{:else}
		<Icon icon={chevronRightIcon} class="cn-rtl-flip" />
	{/if}
</li>
