<script lang="ts" module>
  const runners = { pnpm: 'pnpm dlx', npm: 'npx', yarn: 'yarn dlx', bun: 'bun x' };

  // Shared, so the choice is kept while navigating.
  let packageManager = $state('npm');
</script>

<script lang="ts">
  import CopyButton from '#lib/components/copy-button.svelte';
  import { siteConfig } from '#lib/config.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  let { name }: { name: string } = $props();

  const args = $derived(`shadcn-svelte@latest add ${siteConfig.url}/r/${name}.json`);
</script>

<Tabs.Root
  bind:value={packageManager}
  class="relative mt-6 gap-0 overflow-hidden rounded-2xl bg-surface-container"
>
  <Tabs.List class="w-full justify-start px-2">
    {#each Object.keys(runners) as manager (manager)}
      <Tabs.Trigger value={manager} class="flex-none">{manager}</Tabs.Trigger>
    {/each}
  </Tabs.List>
  {#each Object.entries(runners) as [manager, runner] (manager)}
    <Tabs.Content value={manager}>
      <pre class="no-scrollbar overflow-x-auto p-4 pr-14 font-mono text-sm">{runner} {args}</pre>
      <CopyButton text="{runner} {args}" />
    </Tabs.Content>
  {/each}
</Tabs.Root>
