---
title: Popover
description: Displays rich content in a portal, triggered by a button.
doc: https://bits-ui.com/docs/components/popover
api: https://bits-ui.com/docs/components/popover#api-reference
material: https://m3.material.io/components/tooltips/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button variant="outlined" {...props}>Open popover</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content>
    <Popover.Header>
      <Popover.Title>Grant value</Popover.Title>
      <Popover.Description>
        Grant value is calculated using the closing stock price from the day before the grant date.
      </Popover.Description>
    </Popover.Header>
  </Popover.Content>
</Popover.Root>
```

## Installation

<InstallCommand name="popover" />

## Usage

```svelte
<script lang="ts">
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<Popover.Root>
  <Popover.Trigger>Open</Popover.Trigger>
  <Popover.Content>Place content for the popover here.</Popover.Content>
</Popover.Root>
```

## Actions

Use `Popover.Close` for buttons that also close the popover.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button variant="tonal" {...props}>Add others</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="pb-2">
    <Popover.Header>
      <Popover.Title>Add others</Popover.Title>
      <Popover.Description>
        Share this collection with friends and create something together.
      </Popover.Description>
    </Popover.Header>
    <div class="-ms-4 flex gap-2">
      <Popover.Close>
        {#snippet child({ props })}
          <Button variant="text" {...props}>Learn more</Button>
        {/snippet}
      </Popover.Close>
      <Popover.Close>
        {#snippet child({ props })}
          <Button variant="text" {...props}>Got it</Button>
        {/snippet}
      </Popover.Close>
    </div>
  </Popover.Content>
</Popover.Root>
```

## Align

Use the `align` prop on `Popover.Content` to set the alignment with the trigger.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<div class="flex flex-wrap justify-center gap-2">
  {#each ['start', 'center', 'end'] as const as align (align)}
    <Popover.Root>
      <Popover.Trigger>
        {#snippet child({ props })}
          <Button variant="outlined" class="capitalize" {...props}>{align}</Button>
        {/snippet}
      </Popover.Trigger>
      <Popover.Content {align} class="w-48">Aligned to {align}</Popover.Content>
    </Popover.Root>
  {/each}
</div>
```

## Form

The first field gets the focus when the popover opens.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button variant="outlined" {...props}>Dimensions</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content align="start" class="py-4">
    <Popover.Header>
      <Popover.Title>Dimensions</Popover.Title>
      <Popover.Description>Set the dimensions for the layer.</Popover.Description>
    </Popover.Header>
    <Input variant="outlined" label="Width" value="100%" />
    <Input variant="outlined" label="Height" value="25px" />
  </Popover.Content>
</Popover.Root>
```
