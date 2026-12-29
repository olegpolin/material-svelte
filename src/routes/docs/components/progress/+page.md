---
title: Progress
description: Displays an indicator showing the completion progress of a task, typically displayed as a progress bar.
doc: https://bits-ui.com/docs/components/progress
api: https://bits-ui.com/docs/components/progress#api-reference
material: https://m3.material.io/components/progress-indicators/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { onMount } from 'svelte';
  import { Progress } from '#lib/components/ui/progress/index.js';

  let value = $state(20);

  onMount(() => {
    const timer = setTimeout(() => (value = 66), 500);
    return () => clearTimeout(timer);
  });
</script>

<Progress {value} wavy class="max-w-sm" aria-label="Download" />
```

For waits of less than 5 seconds, use a [Loading Indicator](/docs/components/loading-indicator).

## Installation

<InstallCommand name="progress" />

## Usage

```svelte
<script lang="ts">
  import { Progress } from '#lib/components/ui/progress/index.js';
</script>

<Progress value={33} aria-label="Download" />
```

## Shape

Lines are flat by default. Use `wavy` for a moving wave, and `thick` for 8px lines.

```svelte run
<script lang="ts">
  import { Progress } from '#lib/components/ui/progress/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Progress value={60} aria-label="Flat" />
  <Progress value={60} wavy aria-label="Wavy" />
  <Progress value={60} thick aria-label="Thick" />
  <Progress value={60} wavy thick aria-label="Wavy and thick" />
</div>
```

## Circular

```svelte run
<script lang="ts">
  import { Progress } from '#lib/components/ui/progress/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-8">
  <Progress variant="circular" value={60} aria-label="Flat" />
  <Progress variant="circular" value={60} wavy aria-label="Wavy" />
  <Progress variant="circular" value={60} thick aria-label="Thick" />
  <Progress variant="circular" value={60} wavy thick aria-label="Wavy and thick" />
</div>
```

## Indeterminate

Leave out `value` when the progress is unknown.

```svelte run
<script lang="ts">
  import { Progress } from '#lib/components/ui/progress/index.js';
</script>

<div class="flex w-full max-w-sm flex-col items-center gap-8">
  <Progress aria-label="Loading" />
  <Progress wavy aria-label="Loading" />
  <div class="flex items-center gap-8">
    <Progress variant="circular" aria-label="Loading" />
    <Progress variant="circular" wavy aria-label="Loading" />
  </div>
</div>
```

## Label

Use a [Field](/docs/components/field) to add a label.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Progress } from '#lib/components/ui/progress/index.js';
</script>

<Field.Field class="w-full max-w-sm">
  <Field.Label id="upload-label" class="justify-between">
    Uploading 12 photos
    <span class="text-on-surface-variant">66%</span>
  </Field.Label>
  <Progress value={66} aria-labelledby="upload-label" />
</Field.Field>
```

## Controlled

Drag the slider to see the wave appear and flatten near both ends.

```svelte run
<script lang="ts">
  import { Progress } from '#lib/components/ui/progress/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state(50);
</script>

<div class="flex w-full max-w-sm flex-col items-center gap-8">
  <Progress variant="circular" {value} wavy aria-label="Circular" />
  <Progress {value} wavy aria-label="Linear" />
  <Slider type="single" bind:value max={100} step={1} aria-label="Progress" />
</div>
```
