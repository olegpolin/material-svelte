<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import type { Component } from 'svelte';
  import type { ClassValue } from 'svelte/elements';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { siteConfig } from '#lib/config.js';
  import { Copy } from '#lib/copy.svelte.js';
  import { whenNear } from '#lib/when-near.js';

  let {
    name,
    load,
    class: className,
  }: { name: string; load: () => Promise<Component>; class?: ClassValue } = $props();

  let near = $state(false);
  const copy = new Copy();
</script>

<div
  class={['flex min-h-80 min-w-0 flex-col gap-1', className]}
  {@attach whenNear(() => (near = true))}
>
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
      aria-label={copy.copied ? 'Copied' : `Copy the command that adds ${name}`}
      onclick={() => copy.write(`npx shadcn-svelte@latest add ${siteConfig.url}/r/${name}.json`)}
    >
      <Icon icon={copy.copied ? checkIcon : terminalIcon} />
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
