<script lang="ts">
	import { mode } from 'mode-watcher';
	import { Toaster as Sonner, type ToasterProps as SonnerProps } from 'svelte-sonner';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import progressActivityIcon from '@material-symbols/svg-600/rounded/progress_activity.svg?raw';
	import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
	import errorIcon from '@material-symbols/svg-600/rounded/error.svg?raw';
	import infoIcon from '@material-symbols/svg-600/rounded/info.svg?raw';
	import warningIcon from '@material-symbols/svg-600/rounded/warning.svg?raw';

	let { ...restProps }: SonnerProps = $props();
</script>

<Sonner
	theme={mode.current}
	class="toaster group"
	style="--normal-bg: var(--color-popover); --normal-text: var(--color-popover-foreground); --normal-border: var(--color-border);"
	toastOptions={{
		classes: {
			toast: 'cn-toast'
		}
	}}
	{...restProps}
>
	{#snippet loadingIcon()}
		<Icon icon={progressActivityIcon} class="size-4 animate-spin" />
	{/snippet}
	{#snippet successIcon()}
		<Icon icon={checkCircleIcon} class="size-4" />
	{/snippet}
	{#snippet errorIcon()}
		<Icon icon={errorIcon} class="size-4" />
	{/snippet}
	{#snippet infoIcon()}
		<Icon icon={infoIcon} class="size-4" />
	{/snippet}
	{#snippet warningIcon()}
		<Icon icon={warningIcon} class="size-4" />
	{/snippet}
</Sonner>
