<script lang="ts">
  import type { Component, Snippet } from 'svelte';
  import CopyButton from '#lib/components/copy-button.svelte';
  import { Button } from '#lib/components/ui/button/index.js';

  // Replaces every markdown code block. A block marked `run` also passes itself as `module`.
  let {
    code,
    title,
    module,
    children,
  }: { code: string; title?: string; module?: { default: Component }; children: Snippet } =
    $props();

  const Demo = $derived(module?.default);
  let expanded = $state(false);
</script>

{#if Demo}
  <div data-slot="component-preview" class="mt-4 mb-12 flex flex-col">
    <div
      class="flex min-h-72 items-center justify-center overflow-x-auto rounded-t-2xl border border-b-0 px-2 py-6 sm:p-10"
    >
      <Demo />
    </div>
    <div
      class={[
        'relative overflow-hidden rounded-b-2xl bg-surface-container',
        !expanded && 'max-h-28',
      ]}
    >
      <div inert={!expanded}>{@render children()}</div>
      {#if expanded}
        <CopyButton text={code} />
      {:else}
        <div
          class="absolute inset-0 flex items-center justify-center bg-linear-to-t from-surface-container to-transparent"
        >
          <Button variant="elevated" size="xs" onclick={() => (expanded = true)}>View code</Button>
        </div>
      {/if}
    </div>
  </div>
{:else}
  <figure
    data-slot="code-block"
    class="relative mt-6 overflow-hidden rounded-2xl bg-surface-container"
  >
    {#if title}
      <figcaption class="px-4 pt-3.5 font-mono type-label-md text-on-surface-variant">
        {title}
      </figcaption>
    {/if}
    {@render children()}
    <CopyButton text={code} />
  </figure>
{/if}
