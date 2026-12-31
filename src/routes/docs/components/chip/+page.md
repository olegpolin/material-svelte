---
title: Chip
description: Compact buttons to filter content, enter information, or start an action.
material: https://m3.material.io/components/chips/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Chip } from '#lib/components/ui/chip/index.js';

  const filters = $state([
    { label: 'Unread', selected: true },
    { label: 'Attachments', selected: false },
    { label: 'Starred', selected: false },
  ]);
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  {#each filters as filter (filter.label)}
    <Chip variant="filter" bind:selected={filter.selected}>{filter.label}</Chip>
  {/each}
</div>
```

## Installation

<InstallCommand name="chip" />

## Usage

```svelte
<script lang="ts">
  import { Chip } from '#lib/components/ui/chip/index.js';

  let selected = $state(false);
</script>

<Chip variant="filter" bind:selected>Unread</Chip>
```

## Filter

Filter chips toggle when pressed. A check icon replaces the leading icon of a selected chip.

```svelte run
<script lang="ts">
  import petsIcon from '@material-symbols/svg-600/rounded/pets.svg?raw';
  import wifiIcon from '@material-symbols/svg-600/rounded/wifi.svg?raw';
  import { Chip } from '#lib/components/ui/chip/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Chip variant="filter" selected>
    <Icon icon={petsIcon} data-icon="inline-start" />
    Pets allowed
  </Chip>
  <Chip variant="filter">
    <Icon icon={wifiIcon} data-icon="inline-start" />
    Wi-Fi
  </Chip>
  <Chip variant="filter">Parking</Chip>
</div>
```

## Input

Input chips show information that the user entered. Set `onremove` to add a remove button.

```svelte run
<script lang="ts">
  import eventIcon from '@material-symbols/svg-600/rounded/event.svg?raw';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Chip } from '#lib/components/ui/chip/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  let people = $state(['Ana', 'Marcus', 'Priya']);
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  {#each people as person (person)}
    <Chip variant="input" onremove={() => (people = people.filter((name) => name !== person))}>
      <Avatar.Root>
        <Avatar.Fallback>{person[0]}</Avatar.Fallback>
      </Avatar.Root>
      {person}
    </Chip>
  {/each}
  <Chip variant="input">
    <Icon icon={eventIcon} data-icon="inline-start" />
    Tomorrow
  </Chip>
</div>
```

## Assist

Assist chips start an action that is related to the content. For new designs, Material recommends an extra small [button](/docs/components/button) instead.

```svelte run
<script lang="ts">
  import eventIcon from '@material-symbols/svg-600/rounded/event.svg?raw';
  import { Chip } from '#lib/components/ui/chip/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Chip>
    <Icon icon={eventIcon} data-icon="inline-start" />
    Add to calendar
  </Chip>
  <Chip>Share</Chip>
</div>
```

## Suggestion

Suggestion chips offer replies or searches. For new designs, Material recommends an extra small [button](/docs/components/button) instead.

```svelte run
<script lang="ts">
  import { Chip } from '#lib/components/ui/chip/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Chip variant="suggestion">Sounds good</Chip>
  <Chip variant="suggestion">On my way</Chip>
  <Chip variant="suggestion">Talk later?</Chip>
</div>
```

## Elevated

Set `elevated` when a chip is placed on an image or a busy background.

```svelte run
<script lang="ts">
  import directionsIcon from '@material-symbols/svg-600/rounded/directions.svg?raw';
  import { Chip } from '#lib/components/ui/chip/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Chip elevated>
    <Icon icon={directionsIcon} data-icon="inline-start" />
    Directions
  </Chip>
  <Chip variant="filter" elevated>Open now</Chip>
  <Chip variant="suggestion" elevated>Coffee</Chip>
</div>
```

## Disabled

```svelte run
<script lang="ts">
  import { Chip } from '#lib/components/ui/chip/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Chip disabled>Share</Chip>
  <Chip variant="filter" disabled>Unread</Chip>
  <Chip variant="filter" selected disabled>Starred</Chip>
  <Chip variant="input" onremove={() => {}} disabled>Ana</Chip>
</div>
```
