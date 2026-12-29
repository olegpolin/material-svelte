<script lang="ts">
  import type { PageProps } from './$types';

  let { data, params }: PageProps = $props();
</script>

<svelte:head>
  <title>{params.name}</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<data.Block />
