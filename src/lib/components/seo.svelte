<script lang="ts">
  import { siteConfig } from '#lib/config.js';

  let { title, description }: { title: string; description: string } = $props();
</script>

<svelte:head>
  <title>{title} - {siteConfig.name}</title>
  <meta name="description" content={description} />
  <meta property="og:title" content={title} />
  <meta property="og:description" content={description} />
  <meta property="og:image" content="{siteConfig.url}/showcase.png" />
  <meta name="twitter:card" content="summary_large_image" />
</svelte:head>
