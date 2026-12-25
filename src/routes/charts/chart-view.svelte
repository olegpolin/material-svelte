<script lang="ts">
	import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
	import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
	import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
	import type { Component } from 'svelte';
	import type { Attachment } from 'svelte/attachments';
	import type { ClassValue } from 'svelte/elements';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import { siteConfig } from '#lib/config.js';

	let {
		name,
		load,
		class: className
	}: { name: string; load: () => Promise<Component>; class?: ClassValue } = $props();

	let near = $state(false);
	let copied = $state(false);

	const whenNear: Attachment = (node) => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				near = true;
				observer.disconnect();
			},
			{ rootMargin: '400px' }
		);
		observer.observe(node);
		return () => observer.disconnect();
	};

	async function copy() {
		await navigator.clipboard.writeText(
			`npx shadcn-svelte@latest add ${siteConfig.url}/r/${name}.json`
		);
		copied = true;
		setTimeout(() => (copied = false), 2000);
	}
</script>

<div class={['flex min-h-80 min-w-0 flex-col gap-1', className]} {@attach whenNear}>
	<div class="flex flex-1 flex-col *:flex-1">
		{#if near}
			{#await load() then Chart}
				<Chart />
			{/await}
		{/if}
	</div>
	<div class="flex items-center ps-4">
		<span class="flex-1 truncate type-label-md text-on-surface-variant">{name}</span>
		<Button
			variant="text"
			size="icon-sm"
			aria-label={copied ? 'Copied' : `Copy the command that adds ${name}`}
			onclick={copy}
		>
			<Icon icon={copied ? checkIcon : terminalIcon} />
		</Button>
		<Button
			variant="text"
			size="icon-sm"
			href="{siteConfig.github}/blob/main/src/lib/registry/charts/{name}.svelte"
			target="_blank"
			rel="noreferrer"
			aria-label="Source of {name} on GitHub"
		>
			<Icon icon={codeIcon} />
		</Button>
	</div>
</div>
