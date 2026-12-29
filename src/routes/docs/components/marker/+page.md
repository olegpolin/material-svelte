---
title: Marker
description: Displays an inline status, system note, bordered row, or labeled separator in a conversation.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import forkRightIcon from '@material-symbols/svg-600/rounded/fork_right.svg?raw';
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Marker.Root>
    <Marker.Icon>
      <Icon icon={forkRightIcon} />
    </Marker.Icon>
    <Marker.Content>Switched to a new branch</Marker.Content>
  </Marker.Root>
  <Marker.Root role="status">
    <Marker.Icon>
      <Spinner />
    </Marker.Icon>
    <Marker.Content class="shimmer">Thinking...</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="separator">
    <Marker.Content>Conversation compacted</Marker.Content>
  </Marker.Root>
  <Marker.Root>
    <Marker.Icon>
      <Icon icon={searchIcon} />
    </Marker.Icon>
    <Marker.Content>Explored 4 files</Marker.Content>
  </Marker.Root>
</div>
```

## Installation

<InstallCommand name="marker" />

## Usage

```svelte
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
</script>

<Marker.Root>
  <Marker.Icon><Icon icon={checkIcon} /></Marker.Icon>
  <Marker.Content>Read 4 files</Marker.Content>
</Marker.Root>
```

## Variants

Set `variant` to `default`, `separator` or `border`.

```svelte run
<script lang="ts">
  import * as Marker from '#lib/components/ui/marker/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Marker.Root>
    <Marker.Content>A default marker for inline notes.</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="separator">
    <Marker.Content>A separator marker</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="border">
    <Marker.Content>A border marker for row boundaries.</Marker.Content>
  </Marker.Root>
</div>
```

## Status

Set `role="status"` on work in progress, so screen readers announce it.

```svelte run
<script lang="ts">
  import * as Marker from '#lib/components/ui/marker/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Marker.Root role="status">
    <Marker.Icon>
      <Spinner />
    </Marker.Icon>
    <Marker.Content>Compacting conversation</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="separator" role="status">
    <Marker.Icon>
      <Spinner />
    </Marker.Icon>
    <Marker.Content>Running tests</Marker.Content>
  </Marker.Root>
</div>
```

## Shimmer

Add the [shimmer](/docs/components/shimmer) class to `Marker.Content` while something is running.

```svelte run
<script lang="ts">
  import * as Marker from '#lib/components/ui/marker/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Marker.Root role="status">
    <Marker.Content class="shimmer">Thinking...</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="separator" role="status">
    <Marker.Content class="shimmer">Reading 4 files</Marker.Content>
  </Marker.Root>
</div>
```

## Separator

Use `separator` for dates and sections. Do not add `role="separator"`: a screen reader would then skip the text.

```svelte run
<script lang="ts">
  import * as Marker from '#lib/components/ui/marker/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Marker.Root variant="separator">
    <Marker.Content>Today</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="separator">
    <Marker.Content>Worked for 42s</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="separator">
    <Marker.Content>Conversation compacted</Marker.Content>
  </Marker.Root>
</div>
```

## Border

Use `border` for a row with a line below it.

```svelte run
<script lang="ts">
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import forkRightIcon from '@material-symbols/svg-600/rounded/fork_right.svg?raw';
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-3">
  <Marker.Root variant="border">
    <Marker.Icon>
      <Icon icon={forkRightIcon} />
    </Marker.Icon>
    <Marker.Content>Switched to release-candidate</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="border">
    <Marker.Icon>
      <Icon icon={searchIcon} />
    </Marker.Icon>
    <Marker.Content>Reviewed 8 related files</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="border">
    <Marker.Icon>
      <Icon icon={descriptionIcon} />
    </Marker.Icon>
    <Marker.Content>Opened implementation notes</Marker.Content>
  </Marker.Root>
</div>
```

## Icon

`Marker.Icon` is hidden from screen readers. Add `flex-col` to put the icon above the text.

```svelte run
<script lang="ts">
  import forkRightIcon from '@material-symbols/svg-600/rounded/fork_right.svg?raw';
  import menuBookIcon from '@material-symbols/svg-600/rounded/menu_book.svg?raw';
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-12">
  <Marker.Root>
    <Marker.Icon>
      <Icon icon={forkRightIcon} />
    </Marker.Icon>
    <Marker.Content>Switched to a new branch</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="separator">
    <Marker.Icon>
      <Icon icon={searchIcon} />
    </Marker.Icon>
    <Marker.Content>Explored 4 files</Marker.Content>
  </Marker.Root>
  <Marker.Root class="flex-col">
    <Marker.Icon>
      <Icon icon={menuBookIcon} />
    </Marker.Icon>
    <Marker.Content>Syncing completed</Marker.Content>
  </Marker.Root>
</div>
```

## Links and buttons

Use the `child` snippet on `Marker.Root` to render a link or a button.

```svelte run
<script lang="ts">
  import forkRightIcon from '@material-symbols/svg-600/rounded/fork_right.svg?raw';
  import replayIcon from '@material-symbols/svg-600/rounded/replay.svg?raw';
  import { toast } from 'svelte-sonner';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Marker.Root>
    {#snippet child({ props })}
      <a href="#links-and-buttons" {...props}>
        <Marker.Icon>
          <Icon icon={forkRightIcon} />
        </Marker.Icon>
        <Marker.Content>View the pull request</Marker.Content>
      </a>
    {/snippet}
  </Marker.Root>
  <Marker.Root class="transition-colors hover:text-on-surface">
    {#snippet child({ props })}
      <button {...props} type="button" onclick={() => toast('You clicked the revert button')}>
        <Marker.Icon>
          <Icon icon={replayIcon} />
        </Marker.Icon>
        <Marker.Content>Revert this change</Marker.Content>
      </button>
    {/snippet}
  </Marker.Root>
</div>
```
