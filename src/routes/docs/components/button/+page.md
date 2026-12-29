---
title: Button
description: Displays a button or a component that looks like a button.
api: https://bits-ui.com/docs/components/button#api-reference
material: https://m3.material.io/components/buttons/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button>Button</Button>
  <Button size="icon-sm" aria-label="Add"><Icon icon={addIcon} /></Button>
</div>
```

## Installation

<InstallCommand name="button" />

## Usage

```svelte
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button variant="tonal">Button</Button>
```

## Variant

Use the `variant` prop to set the emphasis of the button.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Button>Filled</Button>
  <Button variant="tonal">Tonal</Button>
  <Button variant="elevated">Elevated</Button>
  <Button variant="outlined">Outlined</Button>
  <Button variant="text">Text</Button>
  <Button variant="error">Error</Button>
</div>
```

## Size

There are five sizes. The default is `sm`.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-4">
  <Button size="xs">Extra small</Button>
  <Button size="sm">Small</Button>
  <Button size="md">Medium</Button>
  <Button size="lg">Large</Button>
  <Button size="xl">Extra large</Button>
</div>
```

## Shape

Buttons are round by default. Both shapes morph to the same corners while they are pressed.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Button size="md">Round</Button>
  <Button size="md" shape="square">Square</Button>
</div>
```

## With icon

Place an [icon](/docs/components/icon) before the label. The button sets its size.

```svelte run
<script lang="ts">
  import sendIcon from '@material-symbols/svg-600/rounded/send-fill.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Button><Icon icon={sendIcon} /> Send</Button>
  <Button variant="tonal" size="md"><Icon icon={editIcon} /> Edit</Button>
</div>
```

## Icon button

Use one of the `icon-*` sizes for a button with only an icon, and give it an `aria-label`. The `text` variant is the standard icon button.

```svelte run
<script lang="ts">
  import favoriteIcon from '@material-symbols/svg-600/rounded/favorite.svg?raw';
  import shareIcon from '@material-symbols/svg-600/rounded/share.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import moreIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Button size="icon-sm" aria-label="Favorite"><Icon icon={favoriteIcon} /></Button>
  <Button size="icon-sm" variant="tonal" aria-label="Share"><Icon icon={shareIcon} /></Button>
  <Button size="icon-sm" variant="outlined" aria-label="Settings">
    <Icon icon={settingsIcon} />
  </Button>
  <Button size="icon-sm" variant="text" aria-label="More"><Icon icon={moreIcon} /></Button>
</div>
```

## Width

Icon buttons can also be `narrow` or `wide`.

```svelte run
<script lang="ts">
  import previousIcon from '@material-symbols/svg-600/rounded/skip_previous-fill.svg?raw';
  import playIcon from '@material-symbols/svg-600/rounded/play_arrow-fill.svg?raw';
  import nextIcon from '@material-symbols/svg-600/rounded/skip_next-fill.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex items-center justify-center gap-2">
  <Button size="icon-md" width="narrow" variant="tonal" aria-label="Previous">
    <Icon icon={previousIcon} />
  </Button>
  <Button size="icon-md" width="wide" aria-label="Play"><Icon icon={playIcon} /></Button>
  <Button size="icon-md" width="narrow" variant="tonal" aria-label="Next">
    <Icon icon={nextIcon} />
  </Button>
</div>
```

## Disabled

Use the `disabled` prop to disable the button.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
  <Button disabled>Filled</Button>
  <Button variant="tonal" disabled>Tonal</Button>
  <Button variant="elevated" disabled>Elevated</Button>
  <Button variant="outlined" disabled>Outlined</Button>
  <Button variant="text" disabled>Text</Button>
</div>
```

## Spinner

Render a `Spinner` inside the button to show a loading state.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<Button variant="tonal" disabled><Spinner /> Saving</Button>
```

## Button group

To place related buttons together, use the [Button Group](/docs/components/button-group) component.

```svelte run
<script lang="ts">
  import replyIcon from '@material-symbols/svg-600/rounded/reply.svg?raw';
  import forwardIcon from '@material-symbols/svg-600/rounded/forward.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<ButtonGroup.Root aria-label="Message actions">
  <Button variant="tonal"><Icon icon={replyIcon} /> Reply</Button>
  <Button variant="tonal"><Icon icon={forwardIcon} /> Forward</Button>
</ButtonGroup.Root>
```

## As link

Pass an `href` to render an `<a>` element that looks like a button. Use the `buttonVariants` helper to make any other element look like one.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<Button href="/docs/components" variant="outlined">Components</Button>
```
