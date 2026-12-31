---
title: Slider
description: An input where the user selects a value from within a given range.
doc: https://bits-ui.com/docs/components/slider
api: https://bits-ui.com/docs/components/slider#api-reference
material: https://m3.material.io/components/sliders/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<Slider type="single" value={40} class="max-w-sm" aria-label="Volume" />
```

## Installation

<InstallCommand name="slider" />

## Usage

```svelte
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<Slider type="single" value={33} max={100} step={1} aria-label="Volume" />
```

## Size

There are five sizes. The default is `xs`.

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
  <Slider type="single" size="xs" value={50} aria-label="Extra small" />
  <Slider type="single" size="sm" value={50} aria-label="Small" />
  <Slider type="single" size="md" value={50} aria-label="Medium" />
  <Slider type="single" size="lg" value={50} aria-label="Large" />
  <Slider type="single" size="xl" value={50} aria-label="Extra large" />
</div>
```

## Icon

Add an icon to the track of a slider of size `md` or larger.

```svelte run
<script lang="ts">
  import volumeUpIcon from '@material-symbols/svg-600/rounded/volume_up.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<Slider type="single" size="md" value={60} class="max-w-sm" aria-label="Volume">
  {#snippet icon()}
    <Icon icon={volumeUpIcon} />
  {/snippet}
</Slider>
```

## Value Indicator

Set `valueIndicator` to show the value while the thumb moves. Pass a function to format it.

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<Slider
  type="single"
  value={21}
  min={10}
  max={30}
  valueIndicator={(value) => `${value}°`}
  class="max-w-sm"
  aria-label="Temperature"
/>
```

## Stops

Set `stops` to show a dot at every step.

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<Slider
  type="single"
  value={40}
  step={20}
  stops
  valueIndicator
  class="max-w-sm"
  aria-label="Brightness"
/>
```

## Centered

Set `centered` to fill the track from the middle.

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<Slider
  type="single"
  value={25}
  min={-50}
  max={50}
  centered
  valueIndicator
  class="max-w-sm"
  aria-label="Balance"
/>
```

## Range

Use `type="multiple"` with two values. Name the thumbs with `thumbLabels`.

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<Slider
  type="multiple"
  value={[25, 60]}
  thumbLabels={['Lowest price', 'Highest price']}
  class="max-w-sm"
/>
```

## Vertical

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<div class="flex h-48 gap-6">
  <Slider type="single" orientation="vertical" value={50} aria-label="Bass" />
  <Slider type="single" orientation="vertical" size="md" value={25} aria-label="Treble" />
</div>
```

## Controlled

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state(30);
</script>

<div class="flex w-full max-w-sm flex-col gap-2">
  <div class="flex items-center justify-between type-body-lg">
    <span id="brightness">Brightness</span>
    <span class="text-on-surface-variant">{value}%</span>
  </div>
  <Slider type="single" bind:value aria-labelledby="brightness" />
</div>
```

## Disabled

```svelte run
<script lang="ts">
  import { Slider } from '#lib/components/ui/slider/index.js';
</script>

<Slider type="single" value={50} disabled class="max-w-sm" aria-label="Volume" />
```
