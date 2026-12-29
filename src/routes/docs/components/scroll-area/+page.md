---
title: Scroll Area
description: Augments native scroll functionality for custom, cross-browser styling.
doc: https://bits-ui.com/docs/components/scroll-area
api: https://bits-ui.com/docs/components/scroll-area#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Item from '#lib/components/ui/item/index.js';
  import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';

  const versions = Array.from({ length: 30 }, (_, index) => `Version 1.${30 - index}`);
</script>

<ScrollArea class="h-72 w-56 rounded-lg bg-surface-container">
  <Item.Group class="py-2">
    {#each versions as version (version)}
      <Item.Root size="sm">
        <Item.Content><Item.Title>{version}</Item.Title></Item.Content>
      </Item.Root>
    {/each}
  </Item.Group>
</ScrollArea>
```

## Installation

<InstallCommand name="scroll-area" />

## Usage

```svelte
<script lang="ts">
  import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';
</script>

<ScrollArea class="h-48 w-80">Your scrollable content.</ScrollArea>
```

## Horizontal

Set `orientation` to `horizontal` or `both`.

```svelte run
<script lang="ts">
  import { ScrollArea } from '#lib/components/ui/scroll-area/index.js';

  const photos = [
    { name: 'Forest', id: '1441974231531-c6227db76b6e' },
    { name: 'Lake', id: '1501785888041-af3ef285b470' },
    { name: 'Mist', id: '1470071459604-3b5ec3a7fe05' },
    { name: 'Coast', id: '1475924156734-496f6cac6ec1' },
  ];
</script>

<ScrollArea orientation="horizontal" class="w-full max-w-md rounded-lg bg-surface-container">
  <div class="flex w-max gap-2 p-4">
    {#each photos as { name, id } (id)}
      <figure class="w-36">
        <img
          src="https://images.unsplash.com/photo-{id}?w=288&h=384&fit=crop"
          alt={name}
          class="aspect-3/4 rounded-md object-cover"
        />
        <figcaption class="pt-2 type-label-lg text-on-surface-variant">{name}</figcaption>
      </figure>
    {/each}
  </div>
</ScrollArea>
```
