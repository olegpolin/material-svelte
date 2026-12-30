---
title: Tooltip
description: A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.
doc: https://bits-ui.com/docs/components/tooltip
api: https://bits-ui.com/docs/components/tooltip#api-reference
material: https://m3.material.io/components/tooltips/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import favoriteIcon from '@material-symbols/svg-600/rounded/favorite.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <Button variant="tonal" size="icon-sm" aria-label="Add to favorites" {...props}>
          <Icon icon={favoriteIcon} />
        </Button>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content>Add to favorites</Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
```

## Installation

<InstallCommand name="tooltip" />

## Usage

Add `Tooltip.Provider` once to your root layout, around the children. It makes sure that only one tooltip is open at a time.

```svelte title="src/routes/+layout.svelte"
<script lang="ts">
  import './layout.css';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';

  let { children } = $props();
</script>

<Tooltip.Provider>
  {@render children()}
</Tooltip.Provider>
```

```svelte
<script lang="ts">
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Root>
  <Tooltip.Trigger>Hover</Tooltip.Trigger>
  <Tooltip.Content>Add to library</Tooltip.Content>
</Tooltip.Root>
```

## Side

Use the `side` prop to set the position of the tooltip.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Provider>
  <div class="flex flex-wrap justify-center gap-2">
    {#each ['left', 'top', 'bottom', 'right'] as const as side (side)}
      <Tooltip.Root>
        <Tooltip.Trigger>
          {#snippet child({ props })}
            <Button variant="outlined" class="capitalize" {...props}>{side}</Button>
          {/snippet}
        </Tooltip.Trigger>
        <Tooltip.Content {side}>Add to library</Tooltip.Content>
      </Tooltip.Root>
    {/each}
  </div>
</Tooltip.Provider>
```

## Keyboard shortcut

Add a [Kbd](/docs/components/kbd) to show the shortcut of the button.

```svelte run
<script lang="ts">
  import saveIcon from '@material-symbols/svg-600/rounded/save.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Kbd } from '#lib/components/ui/kbd/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <Button variant="outlined" size="icon-sm" aria-label="Save changes" {...props}>
          <Icon icon={saveIcon} />
        </Button>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content>Save changes <Kbd>S</Kbd></Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
```

## Disabled button

A disabled button has no pointer events. Wrap it with a `span` to show a tooltip.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
        <span class="inline-block rounded-full focus-ring" {...props} tabindex="0">
          <Button variant="tonal" disabled>Publish</Button>
        </span>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content>Add a title first</Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
```

## Rich tooltip

For a tooltip with a title or actions, use a [Popover](/docs/components/popover) with the `openOnHover` prop.

```svelte run
<script lang="ts">
  import infoIcon from '@material-symbols/svg-600/rounded/info.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<Popover.Root>
  <Popover.Trigger openOnHover openDelay={300}>
    {#snippet child({ props })}
      <Button variant="text" size="icon-sm" aria-label="About storage" {...props}>
        <Icon icon={infoIcon} />
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="pb-2">
    <Popover.Header>
      <Popover.Title>Storage</Popover.Title>
      <Popover.Description>
        Photos in original quality count toward the storage of your account.
      </Popover.Description>
    </Popover.Header>
    <Button variant="text" class="-ms-4 self-start">Learn more</Button>
  </Popover.Content>
</Popover.Root>
```
