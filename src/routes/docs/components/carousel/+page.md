---
title: Carousel
description: A carousel with motion and swipe built using Embla.
material: https://m3.material.io/components/carousel/overview
doc: https://www.embla-carousel.com/docs/v8/get-started/svelte
api: https://www.embla-carousel.com/docs/v8/api
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const places = [
    { name: 'Valley', id: '1506744038136-46273834b3fb' },
    { name: 'Forest', id: '1441974231531-c6227db76b6e' },
    { name: 'Lake', id: '1501785888041-af3ef285b470' },
    { name: 'Mist', id: '1470071459604-3b5ec3a7fe05' },
    { name: 'Coast', id: '1475924156734-496f6cac6ec1' },
    { name: 'Hills', id: '1469474968028-56623f02e42e' },
    { name: 'Meadow', id: '1465146344425-f00d5f5c8f07' },
  ];
</script>

<Carousel.Root layout="multi-browse" class="w-full" aria-label="Places">
  <Carousel.Content>
    {#each places as { name, id } (id)}
      <Carousel.Item>
        <img
          src="https://images.unsplash.com/photo-{id}?w=500&h=500&fit=crop"
          alt={name}
          class="h-52 w-full object-cover"
        />
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <div class="mt-4 flex justify-end gap-2">
    <Carousel.Previous class="relative inset-auto" />
    <Carousel.Next class="relative inset-auto" />
  </div>
</Carousel.Root>
```

## Installation

<InstallCommand name="carousel" />

## Usage

```svelte
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<Carousel.Root>
  <Carousel.Content>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
    <Carousel.Item>...</Carousel.Item>
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

The buttons are placed outside of the carousel. Leave space for them, or change their position with a class. Always add them when the items are not links or buttons, because the keyboard cannot reach such items.

## Multi-browse

Set `layout="multi-browse"` to show large, medium and small items at the same time. Items change their size while they scroll. Use `itemWidth` to set the preferred width of the large items in pixels. The exact width depends on the space.

Items are clipped, so their content does not reflow. Use the `--carousel-mask` variable to keep a label inside the visible part, and `--carousel-progress` to fade it out when the item gets small.

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const places = [
    { name: 'Valley', id: '1506744038136-46273834b3fb' },
    { name: 'Forest', id: '1441974231531-c6227db76b6e' },
    { name: 'Lake', id: '1501785888041-af3ef285b470' },
    { name: 'Mist', id: '1470071459604-3b5ec3a7fe05' },
    { name: 'Coast', id: '1475924156734-496f6cac6ec1' },
    { name: 'Hills', id: '1469474968028-56623f02e42e' },
  ];
</script>

<Carousel.Root layout="multi-browse" itemWidth={240} class="w-full" aria-label="Places">
  <Carousel.Content>
    {#each places as { name, id } (id)}
      <Carousel.Item>
        <img
          src="https://images.unsplash.com/photo-{id}?w=600&h=500&fit=crop"
          alt=""
          class="h-52 w-full object-cover"
        />
        <div
          class="absolute inset-x-0 bottom-0 bg-linear-to-t from-scrim/60 p-4 type-title-md text-white opacity-(--carousel-progress)"
        >
          <div class="ms-(--carousel-mask)">{name}</div>
        </div>
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <div class="mt-4 flex justify-end gap-2">
    <Carousel.Previous class="relative inset-auto" />
    <Carousel.Next class="relative inset-auto" />
  </div>
</Carousel.Root>
```

## Hero

Set `layout="hero"` to put the focus on one large item next to a small one.

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const photos = [
    '1501785888041-af3ef285b470',
    '1469474968028-56623f02e42e',
    '1475924156734-496f6cac6ec1',
    '1506744038136-46273834b3fb',
  ];
</script>

<Carousel.Root layout="hero" class="w-full" aria-label="Photos">
  <Carousel.Content>
    {#each photos as id, index (id)}
      <Carousel.Item>
        <img
          src="https://images.unsplash.com/photo-{id}?w=1100&h=560&fit=crop"
          alt="Landscape {index + 1}"
          class="h-64 w-full object-cover"
        />
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <div class="mt-4 flex justify-end gap-2">
    <Carousel.Previous class="relative inset-auto" />
    <Carousel.Next class="relative inset-auto" />
  </div>
</Carousel.Root>
```

Use `layout="centered-hero"` to show a small item on both sides.

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const photos = [
    '1441974231531-c6227db76b6e',
    '1470071459604-3b5ec3a7fe05',
    '1465146344425-f00d5f5c8f07',
    '1447752875215-b2761acb3c5d',
    '1501785888041-af3ef285b470',
  ];
</script>

<Carousel.Root layout="centered-hero" class="w-full" aria-label="Photos">
  <Carousel.Content>
    {#each photos as id, index (id)}
      <Carousel.Item>
        <img
          src="https://images.unsplash.com/photo-{id}?w=1100&h=560&fit=crop"
          alt="Landscape {index + 1}"
          class="h-64 w-full object-cover"
        />
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <div class="mt-4 flex justify-end gap-2">
    <Carousel.Previous class="relative inset-auto" />
    <Carousel.Next class="relative inset-auto" />
  </div>
</Carousel.Root>
```

## Uncontained

By default, all items have the same size and scroll past the edge. Set the size with `itemWidth`, or with a `basis-*` class on the items. The `dragFree` option turns off snapping.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const forecast = [
    { day: 'Monday', temperature: 21 },
    { day: 'Tuesday', temperature: 23 },
    { day: 'Wednesday', temperature: 19 },
    { day: 'Thursday', temperature: 18 },
    { day: 'Friday', temperature: 22 },
    { day: 'Saturday', temperature: 25 },
  ];
</script>

<Carousel.Root itemWidth={200} opts={{ dragFree: true }} class="w-full" aria-label="Forecast">
  <Carousel.Content>
    {#each forecast as { day, temperature } (day)}
      <Carousel.Item>
        <Card.Root class="h-40 justify-between rounded-none">
          <Card.Header><Card.Title>{day}</Card.Title></Card.Header>
          <Card.Content class="type-display-sm">{temperature}°</Card.Content>
        </Card.Root>
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <div class="mt-4 flex justify-end gap-2">
    <Carousel.Previous class="relative inset-auto" />
    <Carousel.Next class="relative inset-auto" />
  </div>
</Carousel.Root>
```

## Full-screen

Without a size, every item fills the carousel. Use `orientation="vertical"` to scroll up and down.

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';

  const photos = [
    '1470071459604-3b5ec3a7fe05',
    '1447752875215-b2761acb3c5d',
    '1475924156734-496f6cac6ec1',
  ];
</script>

<Carousel.Root orientation="vertical" class="my-12 w-full max-w-64" aria-label="Photos">
  <Carousel.Content class="h-96">
    {#each photos as id, index (id)}
      <Carousel.Item>
        <img
          src="https://images.unsplash.com/photo-{id}?w=512&h=768&fit=crop"
          alt="Landscape {index + 1}"
          class="size-full object-cover"
        />
      </Carousel.Item>
    {/each}
  </Carousel.Content>
  <Carousel.Previous />
  <Carousel.Next />
</Carousel.Root>
```

## Options

Use `opts` to pass options to Embla. See the [Embla docs](https://www.embla-carousel.com/docs/v8/api/options) for all of them.

```svelte
<Carousel.Root opts={{ align: 'center', loop: true }}>
  <!-- ... -->
</Carousel.Root>
```

`loop` only works with the uncontained layout.

## API

Use `setApi` to get the Embla API, for example to show the current slide.

```svelte run
<script lang="ts">
  import * as Carousel from '#lib/components/ui/carousel/index.js';
  import type { CarouselAPI } from '#lib/components/ui/carousel/context.js';

  const photos = [
    '1506744038136-46273834b3fb',
    '1441974231531-c6227db76b6e',
    '1469474968028-56623f02e42e',
  ];

  let current = $state(1);

  function setApi(api: CarouselAPI | undefined) {
    api?.on('select', () => (current = api.selectedScrollSnap() + 1));
  }
</script>

<div class="flex w-full max-w-md flex-col items-center gap-4 px-12">
  <Carousel.Root {setApi} class="w-full" aria-label="Photos">
    <Carousel.Content>
      {#each photos as id, index (id)}
        <Carousel.Item>
          <img
            src="https://images.unsplash.com/photo-{id}?w=720&h=480&fit=crop"
            alt="Landscape {index + 1}"
            class="aspect-3/2 w-full object-cover"
          />
        </Carousel.Item>
      {/each}
    </Carousel.Content>
    <Carousel.Previous />
    <Carousel.Next />
  </Carousel.Root>
  <div class="type-body-md text-on-surface-variant">Slide {current} of {photos.length}</div>
</div>
```

## Plugins

Use `plugins` to add [Embla plugins](https://www.embla-carousel.com/docs/v8/plugins), for example to play the slides automatically:

```
npm install embla-carousel-autoplay
```

```svelte
<script lang="ts">
  import Autoplay from 'embla-carousel-autoplay';
  import * as Carousel from '#lib/components/ui/carousel/index.js';
</script>

<Carousel.Root plugins={[Autoplay({ delay: 4000 })]}>
  <!-- ... -->
</Carousel.Root>
```
