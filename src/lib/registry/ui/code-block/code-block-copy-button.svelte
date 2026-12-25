<script lang="ts">
	import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
	import contentCopyIcon from '@material-symbols/svg-600/rounded/content_copy.svg?raw';
	import { onDestroy } from 'svelte';
	import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import { cn } from '#lib/utils.js';

	let {
		ref = $bindable(null),
		class: className,
		value,
		variant = 'text',
		size = 'icon-xs',
		onclick,
		...restProps
	}: Omit<ButtonProps, 'onclick'> & {
		value: string;
		onclick?: (e: MouseEvent) => void;
	} = $props();

	let copied = $state(false);
	let timeout: ReturnType<typeof setTimeout> | undefined;

	function copy() {
		navigator.clipboard
			.writeText(value)
			.then(() => {
				copied = true;
				clearTimeout(timeout);
				timeout = setTimeout(() => (copied = false), 2000);
			})
			.catch(() => {});
	}

	onDestroy(() => clearTimeout(timeout));
</script>

<Button
	bind:ref
	data-slot="code-block-copy-button"
	data-copied={copied || undefined}
	{variant}
	{size}
	aria-label={copied ? 'Copied' : 'Copy'}
	class={cn(className)}
	onclick={(e) => {
		onclick?.(e);
		copy();
	}}
	{...restProps}
>
	{#if copied}
		<Icon icon={checkIcon} />
	{:else}
		<Icon icon={contentCopyIcon} />
	{/if}
</Button>
<span aria-live="polite" class="sr-only">{copied ? 'Copied' : ''}</span>
