---
title: Card
description: Displays a card with header, content, and footer.
material: https://m3.material.io/components/cards/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root variant="outlined" class="w-full max-w-sm">
  <img
    src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&h=450&fit=crop"
    alt="A river between mountains"
    class="aspect-video object-cover"
  />
  <Card.Header>
    <Card.Title>Yosemite Valley</Card.Title>
    <Card.Description>Three days of trails, waterfalls and granite cliffs.</Card.Description>
  </Card.Header>
  <Card.Footer class="justify-end">
    <Button variant="outlined">Share</Button>
    <Button>Plan trip</Button>
  </Card.Footer>
</Card.Root>
```

## Installation

<InstallCommand name="card" />

## Usage

```svelte
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>Title</Card.Title>
    <Card.Description>Description</Card.Description>
    <Card.Action>Action</Card.Action>
  </Card.Header>
  <Card.Content>Content</Card.Content>
  <Card.Footer>Footer</Card.Footer>
</Card.Root>
```

## Variant

Use the `variant` prop to set how much a card stands out from the background.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<div class="grid w-full gap-2 sm:grid-cols-3">
  <Card.Root variant="elevated" class="h-36">
    <Card.Header><Card.Title>Elevated</Card.Title></Card.Header>
  </Card.Root>
  <Card.Root variant="filled" class="h-36">
    <Card.Header><Card.Title>Filled</Card.Title></Card.Header>
  </Card.Root>
  <Card.Root variant="outlined" class="h-36">
    <Card.Header><Card.Title>Outlined</Card.Title></Card.Header>
  </Card.Root>
</div>
```

## Interactive

Pass `href` to make the whole card a link, or `onclick` to make it a button. It gets a state layer, a ripple and a higher elevation on hover.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';

  let count = $state(0);
</script>

<div class="grid w-full gap-2 sm:grid-cols-3">
  <Card.Root variant="elevated" href="/docs/components">
    <Card.Header>
      <Card.Title>Link</Card.Title>
      <Card.Description>Opens the components</Card.Description>
    </Card.Header>
  </Card.Root>
  <Card.Root onclick={() => count++}>
    <Card.Header>
      <Card.Title>Button</Card.Title>
      <Card.Description>Pressed {count} times</Card.Description>
    </Card.Header>
  </Card.Root>
  <Card.Root variant="outlined" onclick={() => count++} disabled>
    <Card.Header>
      <Card.Title>Disabled</Card.Title>
      <Card.Description>Cannot be pressed</Card.Description>
    </Card.Header>
  </Card.Root>
</div>
```

## Media

An image or video that is the first or last child of the card fills it from edge to edge.

```svelte run
<script lang="ts">
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Card.Root variant="elevated" class="w-full max-w-xs">
  <div class="flex items-center gap-4 px-4">
    <Avatar.Root><Avatar.Fallback>A</Avatar.Fallback></Avatar.Root>
    <Card.Header class="flex-1 gap-0 px-0">
      <Card.Title>Morning light</Card.Title>
      <Card.Description>Ana, 2 hours ago</Card.Description>
    </Card.Header>
    <Button variant="text" size="icon-sm" aria-label="More" class="-me-2">
      <Icon icon={moreVertIcon} />
    </Button>
  </div>
  <img
    src="https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=640&h=480&fit=crop"
    alt="Fog over a green valley"
    class="aspect-4/3 object-cover"
  />
</Card.Root>
```

## Size

Use `size="sm"` for a card with less space inside.

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
</script>

<Card.Root size="sm" class="w-full max-w-xs">
  <Card.Header>
    <Card.Title>Scheduled reports</Card.Title>
    <Card.Description>Weekly snapshots. No more manual exports.</Card.Description>
    <Card.Action><Badge variant="filled">New</Badge></Card.Action>
  </Card.Header>
  <Card.Footer>
    <Button size="xs">Set up</Button>
    <Button size="xs" variant="text">Learn more</Button>
  </Card.Footer>
</Card.Root>
```

## Spacing

The `--card-spacing` variable sets the space between the sections and at the edges. Use `-mx-(--card-spacing)` to place content from edge to edge.

```svelte run
<script lang="ts">
  import * as Card from '#lib/components/ui/card/index.js';
  import { Separator } from '#lib/components/ui/separator/index.js';
</script>

<Card.Root variant="outlined" class="w-full max-w-sm [--card-spacing:--spacing(6)]">
  <Card.Header>
    <Card.Title>Terms of service</Card.Title>
    <Card.Description>Last updated in March</Card.Description>
  </Card.Header>
  <Card.Content>
    <Separator class="-mx-(--card-spacing) mb-(--card-spacing) data-horizontal:w-auto" />
    You are responsible for the content that you upload, and for the people that you share it with.
  </Card.Content>
</Card.Root>
```
