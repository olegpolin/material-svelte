---
title: Skeleton
description: Use to show a placeholder while content is loading.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex items-center gap-4">
  <Skeleton class="size-12 rounded-full" />
  <div class="flex flex-col gap-2">
    <Skeleton class="h-4 w-60" />
    <Skeleton class="h-4 w-48" />
  </div>
</div>
```

## Installation

<InstallCommand name="skeleton" />

## Usage

```svelte
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<Skeleton class="h-5 w-24" />
```

## Card

Match the size and shape of the content that is loading.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<Card.Root variant="outlined" class="w-full max-w-xs">
  <Card.Header>
    <Skeleton class="h-5 w-2/3" />
    <Skeleton class="h-4 w-1/2" />
  </Card.Header>
  <Card.Content>
    <Skeleton class="aspect-video w-full rounded-md" />
  </Card.Content>
</Card.Root>
```

## Text

```svelte run
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex w-full max-w-xs flex-col gap-2">
  <Skeleton class="h-4 w-full" />
  <Skeleton class="h-4 w-full" />
  <Skeleton class="h-4 w-3/4" />
</div>
```

## List

```svelte run
<script lang="ts">
  import { Skeleton } from '#lib/components/ui/skeleton/index.js';
</script>

<div class="flex w-full max-w-xs flex-col gap-4">
  {#each [1, 2, 3] as row (row)}
    <div class="flex items-center gap-4">
      <Skeleton class="size-10 shrink-0 rounded-full" />
      <Skeleton class="h-4 flex-1" />
      <Skeleton class="h-4 w-12" />
    </div>
  {/each}
</div>
```
