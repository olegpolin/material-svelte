---
title: FAB Menu
description: Opens from a FAB to show two to six related actions.
doc: https://bits-ui.com/docs/components/dropdown-menu
api: https://bits-ui.com/docs/components/dropdown-menu#api-reference
material: https://m3.material.io/components/fab-menu/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import replyIcon from '@material-symbols/svg-600/rounded/reply.svg?raw';
  import replyAllIcon from '@material-symbols/svg-600/rounded/reply_all.svg?raw';
  import forwardIcon from '@material-symbols/svg-600/rounded/forward.svg?raw';
  import snoozeIcon from '@material-symbols/svg-600/rounded/snooze.svg?raw';
  import archiveIcon from '@material-symbols/svg-600/rounded/archive.svg?raw';
  import * as FabMenu from '#lib/components/ui/fab-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<FabMenu.Root>
  <FabMenu.Trigger aria-label="Actions"><Icon icon={addIcon} /></FabMenu.Trigger>
  <FabMenu.Content>
    <FabMenu.Item><Icon icon={replyIcon} /> Reply</FabMenu.Item>
    <FabMenu.Item><Icon icon={replyAllIcon} /> Reply all</FabMenu.Item>
    <FabMenu.Item><Icon icon={forwardIcon} /> Forward</FabMenu.Item>
    <FabMenu.Item><Icon icon={snoozeIcon} /> Snooze</FabMenu.Item>
    <FabMenu.Item><Icon icon={archiveIcon} /> Archive</FabMenu.Item>
  </FabMenu.Content>
</FabMenu.Root>
```

## Installation

<InstallCommand name="fab-menu" />

## Usage

```svelte
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import * as FabMenu from '#lib/components/ui/fab-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<FabMenu.Root>
  <FabMenu.Trigger class="fixed end-4 bottom-4" aria-label="Create">
    <Icon icon={addIcon} />
  </FabMenu.Trigger>
  <FabMenu.Content>
    <FabMenu.Item>Document</FabMenu.Item>
    <FabMenu.Item>Photo</FabMenu.Item>
  </FabMenu.Content>
</FabMenu.Root>
```

## Variant

Use the `variant` prop to pick one of the three color sets.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import documentIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import noteIcon from '@material-symbols/svg-600/rounded/sticky_note_2.svg?raw';
  import photoIcon from '@material-symbols/svg-600/rounded/image.svg?raw';
  import * as FabMenu from '#lib/components/ui/fab-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const variants = ['primary', 'secondary', 'tertiary'] as const;
</script>

<div class="flex gap-6">
  {#each variants as variant (variant)}
    <FabMenu.Root {variant}>
      <FabMenu.Trigger aria-label="Create {variant}"><Icon icon={addIcon} /></FabMenu.Trigger>
      <FabMenu.Content>
        <FabMenu.Item><Icon icon={documentIcon} /> Document</FabMenu.Item>
        <FabMenu.Item><Icon icon={photoIcon} /> Photo</FabMenu.Item>
        <FabMenu.Item><Icon icon={noteIcon} /> Note</FabMenu.Item>
      </FabMenu.Content>
    </FabMenu.Root>
  {/each}
</div>
```

## Size

The menu can open from any size of FAB. The close button is always 56px.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import documentIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import noteIcon from '@material-symbols/svg-600/rounded/sticky_note_2.svg?raw';
  import photoIcon from '@material-symbols/svg-600/rounded/image.svg?raw';
  import * as FabMenu from '#lib/components/ui/fab-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const sizes = ['sm', 'md', 'lg'] as const;
</script>

<div class="flex items-end gap-6">
  {#each sizes as size (size)}
    <FabMenu.Root {size}>
      <FabMenu.Trigger aria-label="Create {size}"><Icon icon={addIcon} /></FabMenu.Trigger>
      <FabMenu.Content>
        <FabMenu.Item><Icon icon={documentIcon} /> Document</FabMenu.Item>
        <FabMenu.Item><Icon icon={photoIcon} /> Photo</FabMenu.Item>
        <FabMenu.Item><Icon icon={noteIcon} /> Note</FabMenu.Item>
      </FabMenu.Content>
    </FabMenu.Root>
  {/each}
</div>
```

## Align

Items line up with the end of the FAB. Set `align` to `start` or `center` when the FAB is not at the end of the screen.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import documentIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import noteIcon from '@material-symbols/svg-600/rounded/sticky_note_2.svg?raw';
  import photoIcon from '@material-symbols/svg-600/rounded/image.svg?raw';
  import * as FabMenu from '#lib/components/ui/fab-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<FabMenu.Root align="start">
  <FabMenu.Trigger aria-label="Create"><Icon icon={addIcon} /></FabMenu.Trigger>
  <FabMenu.Content>
    <FabMenu.Item><Icon icon={documentIcon} /> Document</FabMenu.Item>
    <FabMenu.Item><Icon icon={photoIcon} /> Photo</FabMenu.Item>
    <FabMenu.Item><Icon icon={noteIcon} /> Note</FabMenu.Item>
  </FabMenu.Content>
</FabMenu.Root>
```
