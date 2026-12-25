<script lang="ts">
	import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
	import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
	import desktopIcon from '@material-symbols/svg-600/rounded/desktop_windows.svg?raw';
	import mobileIcon from '@material-symbols/svg-600/rounded/mobile.svg?raw';
	import openIcon from '@material-symbols/svg-600/rounded/open_in_new.svg?raw';
	import tabletIcon from '@material-symbols/svg-600/rounded/tablet.svg?raw';
	import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
	import type { Attachment } from 'svelte/attachments';
	import { Button } from '#lib/components/ui/button/index.js';
	import { Icon } from '#lib/components/ui/icon/index.js';
	import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
	import { siteConfig } from '#lib/config.js';
	import { siteTheme } from '#lib/site-theme.svelte.js';
	import type { Block } from './blocks.js';

	let { name, title, description }: Block = $props();

	const widths = [
		{ value: '100%', label: 'Desktop', icon: desktopIcon },
		{ value: '768px', label: 'Tablet', icon: tabletIcon },
		{ value: '390px', label: 'Mobile', icon: mobileIcon }
	];

	let width = $state('100%');
	let near = $state(false);
	let loaded = $state(false);
	let copied = $state(false);

	const whenNear: Attachment = (node) => {
		const observer = new IntersectionObserver(
			([entry]) => {
				if (!entry.isIntersecting) return;
				near = true;
				observer.disconnect();
			},
			{ rootMargin: '200px' }
		);
		observer.observe(node);
		return () => observer.disconnect();
	};

	function copy() {
		navigator.clipboard
			.writeText(`npx shadcn-svelte@latest add ${siteConfig.url}/r/${name}.json`)
			.then(() => {
				copied = true;
				setTimeout(() => (copied = false), 2000);
			})
			.catch(() => {});
	}

	/** The light or dark mode is shared through local storage, the colors are not. */
	function onload(event: Event) {
		const { contentDocument } = event.currentTarget as HTMLIFrameElement;
		if (siteTheme.css && contentDocument) {
			const style = contentDocument.createElement('style');
			style.textContent = siteTheme.css;
			contentDocument.body.append(style);
		}
		loaded = true;
	}
</script>

<section id={name} class="flex flex-col gap-4">
	<div class="flex flex-wrap items-end justify-between gap-4">
		<header class="flex flex-col gap-1">
			<h2 class="type-headline-sm type-emphasized">{title}</h2>
			<p class="type-body-lg text-on-surface-variant">{description}</p>
		</header>
		<div class="flex items-center gap-2">
			<Button variant="tonal" onclick={copy}>
				<Icon icon={copied ? checkIcon : terminalIcon} />
				{copied ? 'Copied' : 'Copy command'}
			</Button>
			<Button
				variant="text"
				size="icon-sm"
				href="{siteConfig.github}/tree/main/src/lib/registry/blocks/{name}"
				target="_blank"
				rel="noreferrer"
				aria-label="Source on GitHub"
			>
				<Icon icon={codeIcon} />
			</Button>
			<Button
				variant="text"
				size="icon-sm"
				href="/view/{name}"
				target="_blank"
				aria-label="Open in a new tab"
			>
				<Icon icon={openIcon} />
			</Button>
			<ToggleGroup.Root
				type="single"
				size="icon-sm"
				bind:value={() => width, (value) => value && (width = value)}
				class="max-lg:hidden"
				aria-label="Width"
			>
				{#each widths as { value, label, icon } (value)}
					<ToggleGroup.Item {value} aria-label={label}><Icon {icon} /></ToggleGroup.Item>
				{/each}
			</ToggleGroup.Root>
		</div>
	</div>
	<div
		class="mx-auto h-200 max-w-full overflow-hidden rounded-3xl bg-surface-container ring-1 ring-outline-variant transition-[width] spring"
		style:width
		{@attach whenNear}
	>
		{#if near}
			<iframe
				src="/view/{name}"
				{title}
				class={['size-full transition-opacity effects-slow', !loaded && 'opacity-0']}
				{onload}
			></iframe>
		{/if}
	</div>
</section>
