---
title: Sheet
description: Extends the Dialog component to display content that complements the main content of the screen.
doc: https://bits-ui.com/docs/components/dialog
api: https://bits-ui.com/docs/components/dialog#api-reference
material: https://m3.material.io/components/side-sheets/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
</script>

<Sheet.Root>
  <Sheet.Trigger class={buttonVariants({ variant: 'tonal' })}>Edit profile</Sheet.Trigger>
  <Sheet.Content>
    <Sheet.Header>
      <Sheet.Title>Edit profile</Sheet.Title>
      <Sheet.Description>Other people can see these details.</Sheet.Description>
    </Sheet.Header>
    <div class="flex flex-1 flex-col gap-4 overflow-y-auto px-6 py-2">
      <Input label="Name" value="Pedro Duarte" />
      <Input label="Username" value="@peduarte" />
    </div>
    <Sheet.Footer>
      <Button type="submit">Save</Button>
      <Sheet.Close class={buttonVariants({ variant: 'outlined' })}>Cancel</Sheet.Close>
    </Sheet.Footer>
  </Sheet.Content>
</Sheet.Root>
```

On phones, consider a [Drawer](/docs/components/drawer) instead, which people can drag away.

## Installation

<InstallCommand name="sheet" />

## Usage

```svelte
<script lang="ts">
  import * as Sheet from '#lib/components/ui/sheet/index.js';
</script>

<Sheet.Root>
  <Sheet.Trigger>Open</Sheet.Trigger>
  <Sheet.Content>
    <Sheet.Header>
      <Sheet.Title>Details</Sheet.Title>
      <Sheet.Description>Information about the selected file.</Sheet.Description>
    </Sheet.Header>
  </Sheet.Content>
</Sheet.Root>
```

## Side

Use the `side` prop of `Sheet.Content` to set the edge that the sheet slides in from. Left and right sheets are up to 400px wide, top and bottom sheets up to 640px.

```svelte run
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';

  const sides = ['top', 'right', 'bottom', 'left'] as const;
</script>

<div class="flex flex-wrap justify-center gap-2">
  {#each sides as side (side)}
    <Sheet.Root>
      <Sheet.Trigger class={buttonVariants({ variant: 'outlined', class: 'capitalize' })}>
        {side}
      </Sheet.Trigger>
      <Sheet.Content {side}>
        <Sheet.Header>
          <Sheet.Title>What's new</Sheet.Title>
          <Sheet.Description>Changes in the latest version.</Sheet.Description>
        </Sheet.Header>
        <div class="flex flex-col gap-4 overflow-y-auto px-6 type-body-md">
          <p>Search now finds text inside your photos and scanned documents.</p>
          <p>Shared albums show who added each photo, and you can sort them by person.</p>
        </div>
        <Sheet.Footer>
          <Sheet.Close class={buttonVariants()}>Got it</Sheet.Close>
        </Sheet.Footer>
      </Sheet.Content>
    </Sheet.Root>
  {/each}
</div>
```

## Scrollable content

Put long content in an element with `overflow-y-auto`, so that the header and the actions stay visible.

```svelte run
<script lang="ts">
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';

  const groups = [
    { title: 'Type', options: ['Documents', 'Spreadsheets', 'Presentations', 'Photos', 'Videos'] },
    { title: 'Owner', options: ['Anyone', 'Owned by me', 'Not owned by me'] },
    { title: 'Modified', options: ['Today', 'Last 7 days', 'Last 30 days', 'This year'] },
  ];
</script>

<Sheet.Root>
  <Sheet.Trigger class={buttonVariants({ variant: 'tonal' })}>Filter files</Sheet.Trigger>
  <Sheet.Content>
    <Sheet.Header>
      <Sheet.Title>Filters</Sheet.Title>
    </Sheet.Header>
    <div class="flex-1 overflow-y-auto border-y px-6 pb-4">
      {#each groups as group (group.title)}
        <h3 class="pt-6 pb-2 type-title-sm">{group.title}</h3>
        {#each group.options as option (option)}
          <label class="flex h-12 items-center gap-4 type-body-lg">
            <Checkbox />
            {option}
          </label>
        {/each}
      {/each}
    </div>
    <Sheet.Footer>
      <Button>Apply</Button>
      <Button variant="outlined">Reset</Button>
    </Sheet.Footer>
  </Sheet.Content>
</Sheet.Root>
```

## Detached

Add a margin and round all corners to detach the sheet from the edge.

```svelte run
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
</script>

<Sheet.Root>
  <Sheet.Trigger class={buttonVariants({ variant: 'tonal' })}>File details</Sheet.Trigger>
  <Sheet.Content class="inset-y-4 right-4 rounded-lg">
    <Sheet.Header>
      <Sheet.Title>Lisbon itinerary</Sheet.Title>
      <Sheet.Description>Document</Sheet.Description>
    </Sheet.Header>
    <dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-4 px-6 type-body-md">
      <dt class="text-on-surface-variant">Owner</dt>
      <dd>Ana Silva</dd>
      <dt class="text-on-surface-variant">Modified</dt>
      <dd>Yesterday, 18:20</dd>
      <dt class="text-on-surface-variant">Size</dt>
      <dd>1.2 MB</dd>
    </dl>
  </Sheet.Content>
</Sheet.Root>
```

## No close button

Use `showCloseButton={false}` on `Sheet.Content` to hide the close button.

```svelte run
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
</script>

<Sheet.Root>
  <Sheet.Trigger class={buttonVariants({ variant: 'tonal' })}>Open sheet</Sheet.Trigger>
  <Sheet.Content showCloseButton={false}>
    <Sheet.Header>
      <Sheet.Title>No close button</Sheet.Title>
      <Sheet.Description>Press Escape or click outside to close this sheet.</Sheet.Description>
    </Sheet.Header>
  </Sheet.Content>
</Sheet.Root>
```
