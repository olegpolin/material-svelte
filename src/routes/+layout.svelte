<script lang="ts">
  import './layout.css';
  import { page } from '$app/state';
  import font from '@fontsource-variable/google-sans-flex/files/google-sans-flex-latin-rond-normal.woff2?url';
  import { ModeWatcher } from 'mode-watcher';
  import favicon from '#lib/assets/favicon.svg';
  import SiteFooter from '#lib/components/site-footer.svelte';
  import SiteHeader from '#lib/components/site-header.svelte';
  import { siteTheme } from '#lib/site-theme.svelte.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Toaster } from '#lib/components/ui/sonner/index.js';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();

  const docs = $derived(page.url.pathname.startsWith('/docs'));
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <link rel="preload" href={font} as="font" type="font/woff2" crossorigin="anonymous" />
</svelte:head>

<ModeWatcher defaultMode="light" />
<Toaster />

{#if siteTheme.css}
  <!-- In the body, so that it comes after the global stylesheet. -->
  <svelte:element this={'style'}>{siteTheme.css}</svelte:element>
{/if}

{#if page.route.id?.startsWith('/view/')}
  {@render children()}
{:else}
  <div class="flex min-h-svh flex-col bg-surface-container">
    <Button href="#main" class="fixed top-3 left-4 z-50 not-focus:sr-only">Skip to content</Button>
    <SiteHeader />
    <!-- In the docs, the main content comes after the navigation. -->
    <main id={docs ? undefined : 'main'} class="flex flex-1 flex-col">
      {@render children()}
    </main>
    {#if !docs}
      <SiteFooter />
    {/if}
  </div>
{/if}
