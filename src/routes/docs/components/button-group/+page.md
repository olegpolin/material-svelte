---
title: Button Group
description: A container that groups related buttons together with consistent styling.
material: https://m3.material.io/components/button-groups/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import replyIcon from '@material-symbols/svg-600/rounded/reply.svg?raw';
  import archiveIcon from '@material-symbols/svg-600/rounded/archive.svg?raw';
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import moreIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<ButtonGroup.Root aria-label="Message actions">
  <Button><Icon icon={replyIcon} /> Reply</Button>
  <Button variant="tonal" size="icon-sm" aria-label="Archive"><Icon icon={archiveIcon} /></Button>
  <Button variant="tonal" size="icon-sm" aria-label="Delete"><Icon icon={deleteIcon} /></Button>
  <Button variant="tonal" size="icon-sm" width="narrow" aria-label="More">
    <Icon icon={moreIcon} />
  </Button>
</ButtonGroup.Root>
```

## Installation

<InstallCommand name="button-group" />

## Usage

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
</script>

<ButtonGroup.Root aria-label="Actions">
  <Button>Button 1</Button>
  <Button>Button 2</Button>
</ButtonGroup.Root>
```

## ButtonGroup vs ToggleGroup

- Use `ButtonGroup` for buttons that perform an action.
- Use [ToggleGroup](/docs/components/toggle-group) for buttons that toggle a state.

## Standard

This is the default. The pressed button grows by 15% and its neighbors make room for it. The gap follows the size of the buttons.

```svelte run
<script lang="ts">
  import previousIcon from '@material-symbols/svg-600/rounded/skip_previous-fill.svg?raw';
  import playIcon from '@material-symbols/svg-600/rounded/play_arrow-fill.svg?raw';
  import nextIcon from '@material-symbols/svg-600/rounded/skip_next-fill.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<ButtonGroup.Root aria-label="Playback">
  <Button size="icon-lg" width="narrow" variant="tonal" aria-label="Previous">
    <Icon icon={previousIcon} />
  </Button>
  <Button size="icon-lg" width="wide" shape="square" aria-label="Play">
    <Icon icon={playIcon} />
  </Button>
  <Button size="icon-lg" width="narrow" variant="tonal" aria-label="Next">
    <Icon icon={nextIcon} />
  </Button>
</ButtonGroup.Root>
```

## Connected

Use `variant="connected"` to join the buttons, or to join buttons with other controls.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
</script>

<ButtonGroup.Root variant="connected" aria-label="Message actions">
  <Button variant="tonal">Archive</Button>
  <Button variant="tonal">Report</Button>
  <Button variant="tonal">Snooze</Button>
</ButtonGroup.Root>
```

## Size

Set the `size` of the buttons. The group has no size of its own.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';

  const sizes = ['xs', 'sm', 'md'] as const;
</script>

<div class="flex flex-col items-center gap-4">
  {#each sizes as size (size)}
    <ButtonGroup.Root aria-label={size}>
      <Button {size} variant="outlined">Cut</Button>
      <Button {size} variant="outlined">Copy</Button>
      <Button {size} variant="outlined">Paste</Button>
    </ButtonGroup.Root>
  {/each}
</div>
```

## Orientation

Set the `orientation` prop to change the layout.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import removeIcon from '@material-symbols/svg-600/rounded/remove.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<ButtonGroup.Root variant="connected" orientation="vertical" aria-label="Zoom">
  <Button variant="tonal" size="icon-sm" aria-label="Zoom in"><Icon icon={addIcon} /></Button>
  <Button variant="tonal" size="icon-sm" aria-label="Zoom out"><Icon icon={removeIcon} /></Button>
</ButtonGroup.Root>
```

## Toggles

Combine buttons with [toggles](/docs/components/toggle) in a standard group.

```svelte run
<script lang="ts">
  import callEndIcon from '@material-symbols/svg-600/rounded/call_end-fill.svg?raw';
  import micIcon from '@material-symbols/svg-600/rounded/mic.svg?raw';
  import micFillIcon from '@material-symbols/svg-600/rounded/mic-fill.svg?raw';
  import videoIcon from '@material-symbols/svg-600/rounded/videocam.svg?raw';
  import videoFillIcon from '@material-symbols/svg-600/rounded/videocam-fill.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Toggle } from '#lib/components/ui/toggle/index.js';

  let mic = $state(true);
  let video = $state(false);
</script>

<ButtonGroup.Root aria-label="Call">
  <Toggle size="icon-md" bind:pressed={mic} aria-label="Microphone">
    <Icon icon={mic ? micFillIcon : micIcon} />
  </Toggle>
  <Toggle size="icon-md" bind:pressed={video} aria-label="Camera">
    <Icon icon={video ? videoFillIcon : videoIcon} />
  </Toggle>
  <Button size="icon-md" width="wide" variant="error" aria-label="Leave">
    <Icon icon={callEndIcon} />
  </Button>
</ButtonGroup.Root>
```

## Nested

Nest connected groups in a standard group to space them.

```svelte run
<script lang="ts">
  import backIcon from '@material-symbols/svg-600/rounded/chevron_left.svg?raw';
  import forwardIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<ButtonGroup.Root aria-label="Pages">
  <ButtonGroup.Root variant="connected">
    <Button variant="outlined">1</Button>
    <Button variant="outlined">2</Button>
    <Button variant="outlined">3</Button>
  </ButtonGroup.Root>
  <ButtonGroup.Root variant="connected">
    <Button variant="outlined" size="icon-sm" aria-label="Previous">
      <Icon icon={backIcon} />
    </Button>
    <Button variant="outlined" size="icon-sm" aria-label="Next"><Icon icon={forwardIcon} /></Button>
  </ButtonGroup.Root>
</ButtonGroup.Root>
```

## Separator

`ButtonGroup.Separator` divides buttons without a container.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
</script>

<ButtonGroup.Root variant="connected" aria-label="Edit">
  <Button variant="text">Copy</Button>
  <ButtonGroup.Separator />
  <Button variant="text">Paste</Button>
</ButtonGroup.Root>
```

## Text

`ButtonGroup.Text` adds a label to the group.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import removeIcon from '@material-symbols/svg-600/rounded/remove.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  let count = $state(2);
</script>

<ButtonGroup.Root variant="connected" aria-label="Guests">
  <Button variant="tonal" size="icon-sm" aria-label="Remove" onclick={() => count--}>
    <Icon icon={removeIcon} />
  </Button>
  <ButtonGroup.Text>{count} guests</ButtonGroup.Text>
  <Button variant="tonal" size="icon-sm" aria-label="Add" onclick={() => count++}>
    <Icon icon={addIcon} />
  </Button>
</ButtonGroup.Root>
```

## Input

Join an `Input` with a button.

```svelte run
<script lang="ts">
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<ButtonGroup.Root variant="connected">
  <Input placeholder="Search" aria-label="Search" />
  <Button size="icon-md" shape="square" aria-label="Search"><Icon icon={searchIcon} /></Button>
</ButtonGroup.Root>
```

## Accessibility

- The group has the `group` role. Use `aria-label` or `aria-labelledby` to label it.
- Use `Tab` to move between the buttons.
