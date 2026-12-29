---
title: Hover Card
description: For sighted users to preview content available behind a link.
doc: https://bits-ui.com/docs/components/link-preview
api: https://bits-ui.com/docs/components/link-preview#api-reference
material: https://m3.material.io/components/tooltips/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<HoverCard.Root>
  <HoverCard.Trigger>
    {#snippet child({ props })}
      <Button variant="text" href="https://svelte.dev" {...props}>@svelte</Button>
    {/snippet}
  </HoverCard.Trigger>
  <HoverCard.Content>
    <div class="flex flex-col gap-1">
      <h4 class="type-title-sm">@svelte</h4>
      <p>Cybernetically enhanced web apps.</p>
    </div>
    <div class="flex items-center gap-2 type-label-md">
      <Icon icon={calendarIcon} class="size-5" />
      Joined September 2022
    </div>
  </HoverCard.Content>
</HoverCard.Root>
```

## Installation

<InstallCommand name="hover-card" />

## Usage

```svelte
<script lang="ts">
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
</script>

<HoverCard.Root>
  <HoverCard.Trigger href="/">Hover</HoverCard.Trigger>
  <HoverCard.Content>Place content for the hover card here.</HoverCard.Content>
</HoverCard.Root>
```

## Side

Use the `side` and `align` props on `HoverCard.Content` to set the position.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
</script>

<div class="flex flex-wrap justify-center gap-2">
  {#each ['left', 'top', 'bottom', 'right'] as const as side (side)}
    <HoverCard.Root openDelay={100} closeDelay={100}>
      <HoverCard.Trigger>
        {#snippet child({ props })}
          <Button variant="outlined" class="capitalize" {...props}>{side}</Button>
        {/snippet}
      </HoverCard.Trigger>
      <HoverCard.Content {side} class="w-48">This card opens on the {side}.</HoverCard.Content>
    </HoverCard.Root>
  {/each}
</div>
```

## Delay

Use `openDelay` and `closeDelay` on `HoverCard.Root` to control when the card opens and closes.

```svelte
<HoverCard.Root openDelay={100} closeDelay={200}>
  <HoverCard.Trigger href="/">Hover</HoverCard.Trigger>
  <HoverCard.Content>Content</HoverCard.Content>
</HoverCard.Root>
```
