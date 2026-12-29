<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import { sunny } from '#lib/registry/lib/shapes.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Chip } from '#lib/components/ui/chip/index.js';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { LoadingIndicator } from '#lib/components/ui/loading-indicator/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
  import Seo from '#lib/components/seo.svelte';
  import Compose from './compose.svelte';
  import Player from './player.svelte';
  import Settings from './settings.svelte';

  const topics = $state([
    { label: 'Design', selected: true },
    { label: 'Music', selected: false },
    { label: 'Travel', selected: true },
    { label: 'Food', selected: false },
    { label: 'Science', selected: false },
  ]);
</script>

<Seo
  title="Material Design for Svelte"
  description="Every shadcn-svelte component, restyled to Google's Material 3 Expressive."
/>

<div
  class="mx-2 flex flex-1 flex-col gap-12 rounded-3xl bg-surface px-4 py-14 sm:px-8 lg:mx-4 lg:gap-16 lg:px-12 lg:py-20"
>
  <div class="mx-auto flex max-w-3xl flex-col items-center gap-6 text-center">
    <h1
      class="type-display-sm type-emphasized text-balance sm:type-display-md sm:type-emphasized lg:text-7xl lg:leading-20"
    >
      Material Design for Svelte
    </h1>
    <p class="max-w-xl type-title-lg text-balance text-on-surface-variant">
      Every shadcn-svelte component, restyled to Google's Material 3 Expressive. The code is yours.
    </p>
    <div class="flex flex-wrap justify-center gap-2">
      <Button size="md" href="/docs/installation">Get started</Button>
      <Button size="md" variant="tonal" href="/docs/components">Components</Button>
    </div>
  </div>
  <div class="mx-auto grid w-full max-w-7xl gap-4 sm:grid-cols-2 xl:grid-cols-4">
    <Player />
    <div
      class="grid min-h-56 place-items-center rounded-4xl bg-tertiary-container p-6 text-on-tertiary-container"
    >
      <div
        class="grid size-44 place-items-center bg-tertiary text-on-tertiary"
        style:clip-path={sunny}
      >
        <span class="type-display-md type-emphasized">24°</span>
      </div>
    </div>
    <div class="flex items-center justify-around rounded-4xl bg-surface-container p-6">
      <LoadingIndicator class="size-20" />
      <Fab size="md" variant="primary" aria-label="Create"><Icon icon={addIcon} /></Fab>
    </div>
    <Settings />
    <div class="flex flex-col justify-center gap-4 rounded-4xl bg-surface-container p-6">
      <h2 class="type-title-md">Topics</h2>
      <div class="flex flex-wrap gap-2">
        {#each topics as topic (topic.label)}
          <Chip variant="filter" bind:selected={topic.selected}>{topic.label}</Chip>
        {/each}
      </div>
    </div>
    <div
      class="flex flex-col items-center justify-center gap-6 rounded-4xl bg-surface-container p-6"
    >
      <ToggleGroup.Root type="single" value="day" aria-label="Period">
        <ToggleGroup.Item value="day">Day</ToggleGroup.Item>
        <ToggleGroup.Item value="week">Week</ToggleGroup.Item>
        <ToggleGroup.Item value="month">Month</ToggleGroup.Item>
      </ToggleGroup.Root>
      <Slider type="single" value={60} size="md" aria-label="Brightness" />
    </div>
    <Compose />
  </div>
</div>
