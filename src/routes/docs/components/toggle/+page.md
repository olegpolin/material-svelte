---
title: Toggle
description: A two-state button that can be either on or off.
doc: https://bits-ui.com/docs/components/toggle
api: https://bits-ui.com/docs/components/toggle#api-reference
material: https://m3.material.io/components/buttons/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import favoriteIcon from '@material-symbols/svg-600/rounded/favorite.svg?raw';
  import favoriteFillIcon from '@material-symbols/svg-600/rounded/favorite-fill.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Toggle } from '#lib/components/ui/toggle/index.js';

  let liked = $state(true);
</script>

<Toggle bind:pressed={liked}>
  <Icon icon={liked ? favoriteFillIcon : favoriteIcon} /> Favorite
</Toggle>
```

## Installation

<InstallCommand name="toggle" />

## Usage

```svelte
<script lang="ts">
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<Toggle>Toggle</Toggle>
```

## Variant

Toggles have the variants of [Button](/docs/components/button), except `error`. The `text` variant is meant for icon toggles.

```svelte run
<script lang="ts">
  import alarmIcon from '@material-symbols/svg-600/rounded/alarm.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Toggle pressed>Filled</Toggle>
  <Toggle pressed variant="tonal">Tonal</Toggle>
  <Toggle pressed variant="elevated">Elevated</Toggle>
  <Toggle pressed variant="outlined">Outlined</Toggle>
  <Toggle pressed variant="text" size="icon-sm" aria-label="Alarm">
    <Icon icon={alarmIcon} />
  </Toggle>
</div>
```

## Icon toggle

Use one of the `icon-*` sizes and show the filled icon while it is on. Icon toggles can be `narrow` or `wide` too.

```svelte run
<script lang="ts">
  import micIcon from '@material-symbols/svg-600/rounded/mic.svg?raw';
  import micFillIcon from '@material-symbols/svg-600/rounded/mic-fill.svg?raw';
  import videoIcon from '@material-symbols/svg-600/rounded/videocam.svg?raw';
  import videoFillIcon from '@material-symbols/svg-600/rounded/videocam-fill.svg?raw';
  import handIcon from '@material-symbols/svg-600/rounded/back_hand.svg?raw';
  import handFillIcon from '@material-symbols/svg-600/rounded/back_hand-fill.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Toggle } from '#lib/components/ui/toggle/index.js';

  let mic = $state(true);
  let video = $state(false);
  let hand = $state(false);
</script>

<div class="flex items-center gap-2">
  <Toggle size="icon-md" variant="tonal" width="wide" bind:pressed={mic} aria-label="Microphone">
    <Icon icon={mic ? micFillIcon : micIcon} />
  </Toggle>
  <Toggle size="icon-md" variant="tonal" width="wide" bind:pressed={video} aria-label="Camera">
    <Icon icon={video ? videoFillIcon : videoIcon} />
  </Toggle>
  <Toggle size="icon-md" variant="tonal" width="narrow" bind:pressed={hand} aria-label="Raise hand">
    <Icon icon={hand ? handFillIcon : handIcon} />
  </Toggle>
</div>
```

## Shape

A round toggle becomes square when it is on, and a square one becomes round.

```svelte run
<script lang="ts">
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Toggle variant="tonal" size="md">Round</Toggle>
  <Toggle variant="tonal" size="md" shape="square">Square</Toggle>
</div>
```

## Size

There are five sizes. The default is `sm`.

```svelte run
<script lang="ts">
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-4">
  <Toggle variant="tonal" size="xs">Extra small</Toggle>
  <Toggle variant="tonal" size="sm">Small</Toggle>
  <Toggle variant="tonal" size="md">Medium</Toggle>
  <Toggle variant="tonal" size="lg">Large</Toggle>
  <Toggle variant="tonal" size="xl">Extra large</Toggle>
</div>
```

## Disabled

Use the `disabled` prop to disable the toggle.

```svelte run
<script lang="ts">
  import { Toggle } from '#lib/components/ui/toggle/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Toggle disabled>Off</Toggle>
  <Toggle disabled pressed>On</Toggle>
  <Toggle disabled variant="outlined">Off</Toggle>
  <Toggle disabled pressed variant="outlined">On</Toggle>
</div>
```
