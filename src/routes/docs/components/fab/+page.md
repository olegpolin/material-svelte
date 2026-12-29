---
title: FAB
description: A floating button for the most important action on a screen.
api: https://bits-ui.com/docs/components/button#api-reference
material: https://m3.material.io/components/floating-action-button/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Fab aria-label="Compose"><Icon icon={editIcon} /></Fab>
```

## Installation

<InstallCommand name="fab" />

## Usage

```svelte
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Fab class="fixed end-4 bottom-4" aria-label="Create"><Icon icon={addIcon} /></Fab>
```

## Variant

Use the `variant` prop to change the colors.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const variants = [
    'primary-container',
    'secondary-container',
    'tertiary-container',
    'primary',
    'secondary',
    'tertiary',
  ] as const;
</script>

<div class="grid grid-cols-3 gap-6">
  {#each variants as variant (variant)}
    <Fab {variant} aria-label={variant}><Icon icon={addIcon} /></Fab>
  {/each}
</div>
```

## Size

There are three sizes. The default is `sm`.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center gap-6">
  <Fab size="sm" aria-label="Small"><Icon icon={addIcon} /></Fab>
  <Fab size="md" aria-label="Medium"><Icon icon={addIcon} /></Fab>
  <Fab size="lg" aria-label="Large"><Icon icon={addIcon} /></Fab>
</div>
```

## Extended

Set a `label` to get an extended FAB.

```svelte run
<script lang="ts">
  import navigationIcon from '@material-symbols/svg-600/rounded/navigation-fill.svg?raw';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-col items-center gap-6">
  <Fab size="sm" label="Navigate"><Icon icon={navigationIcon} /></Fab>
  <Fab size="md" label="Navigate"><Icon icon={navigationIcon} /></Fab>
  <Fab size="lg" label="Navigate"><Icon icon={navigationIcon} /></Fab>
</div>
```

## Expanded

Use the `expanded` prop to collapse an extended FAB, for example while the page scrolls. The label still names the button.

```svelte run
<script lang="ts">
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';

  let expanded = $state(true);
</script>

<div class="flex w-48 flex-col items-start gap-6">
  <Fab label="Compose" {expanded}><Icon icon={editIcon} /></Fab>
  <div class="flex items-center gap-3">
    <Switch id="fab-expanded" bind:checked={expanded} />
    <Label for="fab-expanded">Expanded</Label>
  </div>
</div>
```

## Menu

To open related actions from a FAB, use the [FAB Menu](/docs/components/fab-menu) component.
