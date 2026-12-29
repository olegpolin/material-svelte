---
title: Toggle Group
description: A set of two-state buttons that can be toggled on or off.
doc: https://bits-ui.com/docs/components/toggle-group
api: https://bits-ui.com/docs/components/toggle-group#api-reference
material: https://m3.material.io/components/button-groups/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
</script>

<ToggleGroup.Root type="single" value="week" aria-label="Period">
  <ToggleGroup.Item value="day">Day</ToggleGroup.Item>
  <ToggleGroup.Item value="week">Week</ToggleGroup.Item>
  <ToggleGroup.Item value="month">Month</ToggleGroup.Item>
  <ToggleGroup.Item value="year">Year</ToggleGroup.Item>
</ToggleGroup.Root>
```

## Installation

<InstallCommand name="toggle-group" />

## Usage

```svelte
<script lang="ts">
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
</script>

<ToggleGroup.Root type="single">
  <ToggleGroup.Item value="a">A</ToggleGroup.Item>
  <ToggleGroup.Item value="b">B</ToggleGroup.Item>
  <ToggleGroup.Item value="c">C</ToggleGroup.Item>
</ToggleGroup.Root>
```

## Multiple

Use `type="multiple"` to allow more than one selected item.

```svelte run
<script lang="ts">
  import boldIcon from '@material-symbols/svg-600/rounded/format_bold.svg?raw';
  import italicIcon from '@material-symbols/svg-600/rounded/format_italic.svg?raw';
  import underlinedIcon from '@material-symbols/svg-600/rounded/format_underlined.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
</script>

<ToggleGroup.Root
  type="multiple"
  variant="tonal"
  size="icon-sm"
  value={['bold', 'italic']}
  aria-label="Text style"
>
  <ToggleGroup.Item value="bold" aria-label="Bold">
    <Icon icon={boldIcon} />
  </ToggleGroup.Item>
  <ToggleGroup.Item value="italic" aria-label="Italic"><Icon icon={italicIcon} /></ToggleGroup.Item>
  <ToggleGroup.Item value="underlined" aria-label="Underlined">
    <Icon icon={underlinedIcon} />
  </ToggleGroup.Item>
</ToggleGroup.Root>
```

## With icon

Show a check, or the filled version of the icon, on the selected item.

```svelte run
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';

  const prices = ['$', '$$', '$$$'];
  let selected = $state(['$$']);
</script>

<ToggleGroup.Root type="multiple" variant="outlined" bind:value={selected} aria-label="Price">
  {#each prices as price (price)}
    <ToggleGroup.Item value={price}>
      {#if selected.includes(price)}<Icon icon={checkIcon} />{/if}
      {price}
    </ToggleGroup.Item>
  {/each}
</ToggleGroup.Root>
```

## Variant

Use the `variant` prop to change the colors.

```svelte run
<script lang="ts">
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';

  const variants = ['filled', 'tonal', 'elevated', 'outlined'] as const;
</script>

<div class="flex flex-col items-center gap-4">
  {#each variants as variant (variant)}
    <ToggleGroup.Root type="single" value="list" {variant} aria-label={variant}>
      <ToggleGroup.Item value="list">List</ToggleGroup.Item>
      <ToggleGroup.Item value="grid">Grid</ToggleGroup.Item>
      <ToggleGroup.Item value="map">Map</ToggleGroup.Item>
    </ToggleGroup.Root>
  {/each}
</div>
```

## Size

There are five sizes, from `xs` to `xl`. The default is `sm`.

```svelte run
<script lang="ts">
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';

  const sizes = ['xs', 'sm', 'md', 'lg'] as const;
</script>

<div class="flex flex-col items-center gap-4">
  {#each sizes as size (size)}
    <ToggleGroup.Root type="single" value="on" {size} aria-label={size}>
      <ToggleGroup.Item value="on">On</ToggleGroup.Item>
      <ToggleGroup.Item value="off">Off</ToggleGroup.Item>
    </ToggleGroup.Root>
  {/each}
</div>
```

## Shape

Use `shape="square"` for a group with square outer corners.

```svelte run
<script lang="ts">
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
</script>

<ToggleGroup.Root type="single" value="photos" shape="square" size="md" aria-label="Content">
  <ToggleGroup.Item value="photos">Photos</ToggleGroup.Item>
  <ToggleGroup.Item value="videos">Videos</ToggleGroup.Item>
  <ToggleGroup.Item value="files">Files</ToggleGroup.Item>
</ToggleGroup.Root>
```

## Full width

The items share the space when the group is wider than they are.

```svelte run
<script lang="ts">
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
</script>

<ToggleGroup.Root
  type="single"
  value="all"
  variant="tonal"
  class="w-full max-w-md"
  aria-label="Filter"
>
  <ToggleGroup.Item value="all">All</ToggleGroup.Item>
  <ToggleGroup.Item value="unread">Unread</ToggleGroup.Item>
  <ToggleGroup.Item value="starred">Starred</ToggleGroup.Item>
</ToggleGroup.Root>
```

## Spacing

Use `spacing` to separate the items. This gives a standard button group, where a pressed item pushes its neighbors aside.

```svelte run
<script lang="ts">
  import shuffleIcon from '@material-symbols/svg-600/rounded/shuffle.svg?raw';
  import repeatIcon from '@material-symbols/svg-600/rounded/repeat.svg?raw';
  import lyricsIcon from '@material-symbols/svg-600/rounded/lyrics.svg?raw';
  import castIcon from '@material-symbols/svg-600/rounded/cast.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
</script>

<ToggleGroup.Root
  type="multiple"
  variant="tonal"
  size="icon-md"
  spacing={2}
  value={['shuffle']}
  aria-label="Playback"
>
  <ToggleGroup.Item value="shuffle" aria-label="Shuffle">
    <Icon icon={shuffleIcon} />
  </ToggleGroup.Item>
  <ToggleGroup.Item value="repeat" aria-label="Repeat"><Icon icon={repeatIcon} /></ToggleGroup.Item>
  <ToggleGroup.Item value="lyrics" aria-label="Lyrics"><Icon icon={lyricsIcon} /></ToggleGroup.Item>
  <ToggleGroup.Item value="cast" aria-label="Cast"><Icon icon={castIcon} /></ToggleGroup.Item>
</ToggleGroup.Root>
```

## Vertical

Use `orientation="vertical"` for vertical toggle groups.

```svelte run
<script lang="ts">
  import leftIcon from '@material-symbols/svg-600/rounded/format_align_left.svg?raw';
  import centerIcon from '@material-symbols/svg-600/rounded/format_align_center.svg?raw';
  import rightIcon from '@material-symbols/svg-600/rounded/format_align_right.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
</script>

<ToggleGroup.Root
  type="single"
  orientation="vertical"
  size="icon-sm"
  value="left"
  aria-label="Alignment"
>
  <ToggleGroup.Item value="left" aria-label="Left"><Icon icon={leftIcon} /></ToggleGroup.Item>
  <ToggleGroup.Item value="center" aria-label="Center"><Icon icon={centerIcon} /></ToggleGroup.Item>
  <ToggleGroup.Item value="right" aria-label="Right"><Icon icon={rightIcon} /></ToggleGroup.Item>
</ToggleGroup.Root>
```

## Disabled

Disable the group, or single items.

```svelte run
<script lang="ts">
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
</script>

<ToggleGroup.Root type="single" value="on" disabled aria-label="Status">
  <ToggleGroup.Item value="on">On</ToggleGroup.Item>
  <ToggleGroup.Item value="off">Off</ToggleGroup.Item>
  <ToggleGroup.Item value="auto">Auto</ToggleGroup.Item>
</ToggleGroup.Root>
```
