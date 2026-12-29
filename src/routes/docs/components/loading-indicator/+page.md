---
title: Loading Indicator
description: Shows that something is loading, with a shape that keeps changing.
material: https://m3.material.io/components/loading-indicator/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { LoadingIndicator } from '#lib/components/ui/loading-indicator/index.js';
</script>

<LoadingIndicator />
```

Use it for waits between 200 milliseconds and 5 seconds. For longer ones, use [Progress](/docs/components/progress).

## Installation

<InstallCommand name="loading-indicator" />

## Usage

```svelte
<script lang="ts">
  import { LoadingIndicator } from '#lib/components/ui/loading-indicator/index.js';
</script>

<LoadingIndicator aria-label="Loading messages" />
```

## Contained

Use `variant="contained"` when the indicator is on top of other content.

```svelte run
<script lang="ts">
  import { LoadingIndicator } from '#lib/components/ui/loading-indicator/index.js';
</script>

<LoadingIndicator variant="contained" />
```

## Progress

Set `value` to a number from 0 to 1 when you know the progress, for example while the user pulls to refresh.

```svelte run
<script lang="ts">
  import { LoadingIndicator } from '#lib/components/ui/loading-indicator/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state(0.4);
</script>

<div class="flex w-64 flex-col items-center gap-8">
  <LoadingIndicator variant="contained" {value} />
  <Slider type="single" bind:value max={1} step={0.01} aria-label="Progress" />
</div>
```

## Size

Set the size with a class, from 24px to 240px.

```svelte run
<script lang="ts">
  import { LoadingIndicator } from '#lib/components/ui/loading-indicator/index.js';
</script>

<div class="flex items-center gap-8">
  <LoadingIndicator class="size-6" />
  <LoadingIndicator />
  <LoadingIndicator class="size-24" />
</div>
```
