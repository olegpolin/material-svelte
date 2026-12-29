---
title: Separator
description: Visually or semantically separates content.
material: https://m3.material.io/components/divider/overview
doc: https://bits-ui.com/docs/components/separator
api: https://bits-ui.com/docs/components/separator#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="flex max-w-sm flex-col gap-4">
  <div>
    <div class="type-title-md">Material Svelte</div>
    <div class="type-body-md text-on-surface-variant">Material 3 Expressive for Svelte</div>
  </div>
  <Separator />
  <div class="type-body-md">A set of components that you can customize, extend, and build on.</div>
</div>
```

## Installation

<InstallCommand name="separator" />

## Usage

```svelte
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<Separator />
```

## Inset

Use `inset="start"` to align a separator with the text of a list, and `inset="middle"` to leave space on both sides.

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="w-full max-w-sm rounded-lg bg-surface type-body-lg">
  <div class="p-4">Full width</div>
  <Separator />
  <div class="p-4">Inset</div>
  <Separator inset="start" />
  <div class="p-4">Middle inset</div>
  <Separator inset="middle" />
  <div class="p-4">Last item</div>
</div>
```

## Vertical

Use `orientation="vertical"` for a vertical separator.

```svelte run
<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<div class="flex h-5 items-center gap-4 type-label-lg">
  <div>Blog</div>
  <Separator orientation="vertical" />
  <div>Docs</div>
  <Separator orientation="vertical" />
  <div>Source</div>
</div>
```
