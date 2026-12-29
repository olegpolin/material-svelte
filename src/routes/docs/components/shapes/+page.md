---
title: Shapes
description: The 35 shapes of Material 3 Expressive, which can morph into each other.
material: https://m3.material.io/styles/shape/overview-principles
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as shapes from '#lib/registry/lib/shapes.js';
</script>

<div class="grid grid-cols-5 gap-4 sm:grid-cols-7 sm:gap-6">
  {#each Object.entries(shapes) as [name, shape] (name)}
    <div title={name} class="size-12 bg-primary" style:clip-path={shape}></div>
  {/each}
</div>
```

## Installation

<InstallCommand name="shapes" />

## Usage

Each shape is a value for `clip-path`. Import only the ones you use:

```svelte
<script lang="ts">
  import { cookie9Sided } from '#lib/registry/lib/shapes.js';
</script>

<img src="/photo.jpg" alt="" class="size-40 object-cover" style:clip-path={cookie9Sided} />
```

## Morph

Change the shape and add a transition. All shapes have the same number of points, so any of them can turn into any other.

```svelte run
<script lang="ts">
  import { cookie12Sided, heart } from '#lib/registry/lib/shapes.js';

  let liked = $state(false);
</script>

<button
  aria-label="Like"
  aria-pressed={liked}
  style:clip-path={liked ? heart : cookie12Sided}
  class={[
    'state-layer size-32 cursor-pointer transition-[clip-path,background-color] spring-slow',
    liked ? 'bg-tertiary text-on-tertiary' : 'bg-primary text-on-primary',
  ]}
  onclick={() => (liked = !liked)}
></button>
```
