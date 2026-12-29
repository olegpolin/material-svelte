---
title: Shimmer
description: Moves a highlight across text while something is in progress.
---

```svelte run
<p class="shimmer type-body-md text-on-surface-variant">Generating response&hellip;</p>
```

## Installation

`shimmer` is a set of CSS utilities in the `shadcn-svelte` package. If you set up your project with the CLI, you already have it. Otherwise, install the package and import it in your global CSS file.

```css
@import 'tailwindcss';
@import 'shadcn-svelte/tailwind.css';
```

## Usage

```svelte
<p class="shimmer text-on-surface-variant">Generating response...</p>
```

The highlight comes from the text color, so it works with any color in light and dark mode.

| Class                       | Description                                  |
| --------------------------- | -------------------------------------------- |
| `shimmer`                   | Adds the shimmer                             |
| `shimmer-once`              | Plays one sweep                              |
| `shimmer-reverse`           | Sweeps in the opposite direction             |
| `shimmer-none`              | Removes the shimmer                          |
| `shimmer-color-<color>`     | Sets the color of the highlight              |
| `shimmer-duration-<number>` | Sets the duration of a sweep in milliseconds |
| `shimmer-spread-<number>`   | Sets the width of the highlight              |
| `shimmer-angle-<number>`    | Sets the angle of the highlight in degrees   |

## Marker

Use it on the content of a [Marker](/docs/components/marker) to show a live status.

```svelte run
<script lang="ts">
  import * as Marker from '#lib/components/ui/marker/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
  <Marker.Root role="status">
    <Marker.Icon>
      <Spinner />
    </Marker.Icon>
    <Marker.Content class="shimmer">Thinking...</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="separator" role="status">
    <Marker.Content class="shimmer">Reading 4 files</Marker.Content>
  </Marker.Root>
</div>
```

## Color

```svelte run
<div class="flex flex-col items-center gap-2 type-body-md text-on-surface-variant">
  <p class="shimmer shimmer-color-primary">Generating response&hellip;</p>
  <p class="shimmer shimmer-color-error">Generating response&hellip;</p>
</div>
```

## Duration

The default is `2000`.

```svelte run
<div
  class="grid w-full max-w-lg gap-6 text-center type-body-md text-on-surface-variant sm:grid-cols-2"
>
  <div class="flex flex-col gap-3">
    <p class="shimmer">Generating response&hellip;</p>
    <p class="font-mono type-body-sm">shimmer</p>
  </div>
  <div class="flex flex-col gap-3">
    <p class="shimmer shimmer-duration-1000">Generating response&hellip;</p>
    <p class="font-mono type-body-sm">shimmer-duration-1000</p>
  </div>
</div>
```

## Spread

```svelte run
<div
  class="grid w-full max-w-lg gap-6 text-center type-body-md text-on-surface-variant sm:grid-cols-2"
>
  <div class="flex flex-col gap-3">
    <p class="shimmer shimmer-spread-4">Generating response&hellip;</p>
    <p class="font-mono type-body-sm">shimmer-spread-4</p>
  </div>
  <div class="flex flex-col gap-3">
    <p class="shimmer shimmer-spread-24">Generating response&hellip;</p>
    <p class="font-mono type-body-sm">shimmer-spread-24</p>
  </div>
</div>
```

## Angle

The default is `20`.

```svelte run
<div
  class="grid w-full max-w-lg gap-6 text-center type-body-md text-on-surface-variant sm:grid-cols-2"
>
  <div class="flex flex-col gap-3">
    <p class="shimmer">Generating response&hellip;</p>
    <p class="font-mono type-body-sm">shimmer</p>
  </div>
  <div class="flex flex-col gap-3">
    <p class="shimmer shimmer-angle-45">Generating response&hellip;</p>
    <p class="font-mono type-body-sm">shimmer-angle-45</p>
  </div>
</div>
```

## Play once

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';

  let replay = $state(0);
</script>

<div class="flex flex-col items-center gap-4">
  {#key replay}
    <p class="shimmer type-body-md text-on-surface-variant shimmer-duration-1100 shimmer-once">
      Generating response&hellip;
    </p>
  {/key}
  <Button variant="outlined" size="sm" onclick={() => (replay += 1)}>Replay</Button>
</div>
```

## None

Use `shimmer-none` to remove the shimmer, for example on large screens.

```svelte run
<div class="flex flex-col items-center gap-3 type-body-md text-on-surface-variant">
  <p class="shimmer md:shimmer-none">Generating response&hellip;</p>
  <p class="font-mono type-body-sm">shimmer md:shimmer-none</p>
</div>
```

## Accessibility

The animation is off when the user prefers reduced motion.

## RTL

The highlight follows the reading direction. Use `shimmer-reverse` to flip it.

```svelte run
<div
  class="grid w-full max-w-lg gap-6 text-center type-body-md text-on-surface-variant sm:grid-cols-2"
>
  <div class="flex flex-col gap-3">
    <p dir="ltr" class="shimmer">Generating response&hellip;</p>
    <p class="font-mono type-body-sm">dir="ltr"</p>
  </div>
  <div class="flex flex-col gap-3">
    <p dir="rtl" class="shimmer">جارٍ إنشاء الرد&hellip;</p>
    <p class="font-mono type-body-sm">dir="rtl"</p>
  </div>
</div>
```
