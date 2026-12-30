<script lang="ts">
  import Seo from '#lib/components/seo.svelte';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
  import type { Snapshot } from './$types';
  import BlockView from './block-view.svelte';
  import { blocks, categories, type BlockCategory } from './blocks.js';

  const title = 'Blocks';
  const description = 'Whole screens made of the components, ready to copy into your app.';

  let category = $state<BlockCategory>('Featured');

  export const snapshot: Snapshot<BlockCategory> = {
    capture: () => category,
    restore: (value) => (category = value),
  };
</script>

<Seo {title} {description} />

<div
  class="mx-2 flex flex-1 flex-col rounded-3xl bg-surface px-4 py-12 sm:px-8 lg:mx-4 lg:px-16 lg:py-20"
>
  <div class="mx-auto flex w-full max-w-6xl flex-col gap-10">
    <header class="flex flex-col gap-4">
      <h1 class="type-display-md type-emphasized lg:text-[5.5rem] lg:leading-24">
        {title}
      </h1>
      <p class="type-title-lg text-balance text-on-surface-variant">{description}</p>
    </header>
    <div class="-mx-4 no-scrollbar overflow-x-auto px-4 py-1">
      <ToggleGroup.Root
        type="single"
        bind:value={() => category, (value) => value && (category = value as BlockCategory)}
        aria-label="Category"
      >
        {#each categories as name (name)}
          <ToggleGroup.Item value={name}>{name}</ToggleGroup.Item>
        {/each}
      </ToggleGroup.Root>
    </div>
    <div class="flex flex-col gap-20">
      {#each blocks.filter((block) => block.category === category) as block (block.name)}
        <BlockView {...block} />
      {/each}
    </div>
  </div>
</div>
