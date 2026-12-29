---
title: Resizable
description: Accessible resizable panel groups and layouts with keyboard support.
material: https://m3.material.io/foundations/layout/canonical-layouts/overview
doc: https://www.paneforge.com
api: https://www.paneforge.com/docs/components/pane-group
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="horizontal" class="h-72! w-full">
  <Resizable.Pane defaultSize={40} minSize={20} class="rounded-lg bg-surface-container">
    <div class="flex h-full items-center justify-center type-title-md">List</div>
  </Resizable.Pane>
  <Resizable.Handle withHandle />
  <Resizable.Pane defaultSize={60} minSize={20} class="rounded-lg bg-surface-container">
    <div class="flex h-full items-center justify-center type-title-md">Detail</div>
  </Resizable.Pane>
</Resizable.PaneGroup>
```

## Installation

<InstallCommand name="resizable" />

## Usage

```svelte
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="horizontal">
  <Resizable.Pane defaultSize={50}>One</Resizable.Pane>
  <Resizable.Handle withHandle />
  <Resizable.Pane defaultSize={50}>Two</Resizable.Pane>
</Resizable.PaneGroup>
```

Focus the handle and use the arrow keys to resize the panes with the keyboard.

## Divider

Without `withHandle`, the handle is a line between the panes.

```svelte run
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup
  direction="horizontal"
  class="h-60! w-full rounded-lg border border-outline-variant bg-surface"
>
  <Resizable.Pane defaultSize={30} minSize={20}>
    <div class="flex h-full items-center justify-center type-title-md">One</div>
  </Resizable.Pane>
  <Resizable.Handle />
  <Resizable.Pane defaultSize={70} minSize={20}>
    <div class="flex h-full items-center justify-center type-title-md">Two</div>
  </Resizable.Pane>
</Resizable.PaneGroup>
```

## Vertical

Use `direction="vertical"` to place the panes on top of each other.

```svelte run
<script lang="ts">
  import * as Resizable from '#lib/components/ui/resizable/index.js';
</script>

<Resizable.PaneGroup direction="vertical" class="h-80! w-full max-w-md">
  <Resizable.Pane defaultSize={35} minSize={20} class="rounded-lg bg-surface-container">
    <div class="flex h-full items-center justify-center type-title-md">Header</div>
  </Resizable.Pane>
  <Resizable.Handle withHandle />
  <Resizable.Pane defaultSize={65} minSize={20} class="rounded-lg bg-surface-container">
    <div class="flex h-full items-center justify-center type-title-md">Content</div>
  </Resizable.Pane>
</Resizable.PaneGroup>
```
