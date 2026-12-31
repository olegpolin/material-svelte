---
title: Aspect Ratio
description: Displays content within a desired ratio.
doc: https://bits-ui.com/docs/components/aspect-ratio
api: https://bits-ui.com/docs/components/aspect-ratio#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';
</script>

<div class="w-full max-w-sm">
  <AspectRatio ratio={16 / 9} class="overflow-hidden rounded-2xl">
    <img
      src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=450&fit=crop"
      alt="A river between mountains"
      class="size-full object-cover"
    />
  </AspectRatio>
</div>
```

## Installation

<InstallCommand name="aspect-ratio" />

## Usage

```svelte
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';
</script>

<AspectRatio ratio={16 / 9}>
  <img src="/photo.jpg" alt="A river" class="size-full object-cover" />
</AspectRatio>
```

## Square

```svelte run
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';
</script>

<div class="w-full max-w-48">
  <AspectRatio ratio={1} class="overflow-hidden rounded-2xl">
    <img
      src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=400&h=400&fit=crop"
      alt="Forest"
      class="size-full object-cover"
    />
  </AspectRatio>
</div>
```

## Portrait

```svelte run
<script lang="ts">
  import { AspectRatio } from '#lib/components/ui/aspect-ratio/index.js';
</script>

<div class="w-full max-w-40">
  <AspectRatio ratio={9 / 16} class="overflow-hidden rounded-2xl">
    <img
      src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=360&h=640&fit=crop"
      alt="Fog over a green valley"
      class="size-full object-cover"
    />
  </AspectRatio>
</div>
```
