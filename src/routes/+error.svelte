<script lang="ts">
  import { page } from '$app/state';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<svelte:head>
  <title>{page.status} - {page.error?.message}</title>
</svelte:head>

<div class="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center">
  <h1 class="type-display-lg type-emphasized text-primary">{page.status}</h1>
  <p class="type-title-lg">{page.error?.message}</p>
  <Button href="/">Go home</Button>
</div>
