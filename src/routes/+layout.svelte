<script lang="ts">
	import './layout.css';
	import { page } from '$app/state';
	import { ModeWatcher } from 'mode-watcher';
	import favicon from '#lib/assets/favicon.svg';
	import SiteFooter from '#lib/components/site-footer.svelte';
	import SiteHeader from '#lib/components/site-header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<ModeWatcher />

<div class="flex min-h-svh flex-col bg-surface-container">
	<SiteHeader />
	<main class="flex flex-1 flex-col">
		{@render children()}
	</main>
	{#if !page.url.pathname.startsWith('/docs')}
		<SiteFooter />
	{/if}
</div>
