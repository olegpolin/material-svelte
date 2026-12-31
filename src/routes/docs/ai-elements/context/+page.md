---
title: Context
description: Shows how much of the context window the conversation uses.
---

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
  import { Progress } from '#lib/components/ui/progress/index.js';

  const limit = 128;
  const rows = [
    { label: 'Input', value: 42.4 },
    { label: 'Output', value: 11.2 },
    { label: 'Reasoning', value: 7.8 },
  ];

  const used = rows.reduce((total, { value }) => total + value, 0);
  const percent = Math.round((used / limit) * 100);
</script>

<HoverCard.Root openDelay={10} closeDelay={100}>
  <HoverCard.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outlined" size="sm">{percent}% context</Button>
    {/snippet}
  </HoverCard.Trigger>
  <HoverCard.Content class="flex w-64 flex-col gap-3">
    <div class="flex items-center justify-between type-label-lg">
      Context
      <span class="text-on-surface-variant">{used.toFixed(1)}k / {limit}k</span>
    </div>
    <Progress value={percent} aria-label="Context used" />
    <dl class="flex flex-col gap-1 type-body-md">
      {#each rows as { label, value } (label)}
        <div class="flex justify-between">
          <dt class="text-on-surface-variant">{label}</dt>
          <dd>{value}k</dd>
        </div>
      {/each}
    </dl>
  </HoverCard.Content>
</HoverCard.Root>
```

## Installation

Add the [Hover Card](/docs/components/hover-card), [Progress](/docs/components/progress) and [Button](/docs/components/button) components.

## Usage

```svelte
<HoverCard.Root openDelay={10} closeDelay={100}>
  <HoverCard.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outlined" size="sm">{percent}% context</Button>
    {/snippet}
  </HoverCard.Trigger>
  <HoverCard.Content class="w-64">
    <Progress value={percent} aria-label="Context used" />
  </HoverCard.Content>
</HoverCard.Root>
```

`percent` is the number of used tokens divided by the context window of your model.
