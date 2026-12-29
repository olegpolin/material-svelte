---
title: Split Button
description: A button with a menu of related actions.
material: https://m3.material.io/components/split-button/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import sendIcon from '@material-symbols/svg-600/rounded/send-fill.svg?raw';
  import scheduleIcon from '@material-symbols/svg-600/rounded/schedule_send.svg?raw';
  import draftIcon from '@material-symbols/svg-600/rounded/draft.svg?raw';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as SplitButton from '#lib/components/ui/split-button/index.js';
</script>

<SplitButton.Root>
  <SplitButton.Leading><Icon icon={sendIcon} /> Send</SplitButton.Leading>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <SplitButton.Trailing {...props} aria-label="More options" />
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="end">
      <DropdownMenu.Item><Icon icon={scheduleIcon} /> Schedule send</DropdownMenu.Item>
      <DropdownMenu.Item><Icon icon={draftIcon} /> Save draft</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</SplitButton.Root>
```

## Installation

<InstallCommand name="split-button" />

## Usage

```svelte
<script lang="ts">
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as SplitButton from '#lib/components/ui/split-button/index.js';
</script>

<SplitButton.Root>
  <SplitButton.Leading>Send</SplitButton.Leading>
  <DropdownMenu.Root>
    <DropdownMenu.Trigger>
      {#snippet child({ props })}
        <SplitButton.Trailing {...props} aria-label="More options" />
      {/snippet}
    </DropdownMenu.Trigger>
    <DropdownMenu.Content align="end">
      <DropdownMenu.Item>Schedule send</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
</SplitButton.Root>
```

## Variant

Use the `variant` prop to set the emphasis of both buttons.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as SplitButton from '#lib/components/ui/split-button/index.js';

  const variants = ['filled', 'tonal', 'elevated', 'outlined'] as const;
</script>

<div class="flex flex-wrap items-center justify-center gap-4">
  {#each variants as variant (variant)}
    <SplitButton.Root {variant}>
      <SplitButton.Leading><Icon icon={addIcon} /> Create</SplitButton.Leading>
      <SplitButton.Trailing aria-label="More options" />
    </SplitButton.Root>
  {/each}
</div>
```

## Size

There are five sizes. The default is `sm`.

```svelte run
<script lang="ts">
  import * as SplitButton from '#lib/components/ui/split-button/index.js';

  const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const;
</script>

<div class="flex flex-col items-center gap-4">
  {#each sizes as size (size)}
    <SplitButton.Root {size}>
      <SplitButton.Leading>Edit</SplitButton.Leading>
      <SplitButton.Trailing aria-label="More options" />
    </SplitButton.Root>
  {/each}
</div>
```

## Icon only

The leading button can have an icon, a label or both.

```svelte run
<script lang="ts">
  import saveIcon from '@material-symbols/svg-600/rounded/save-fill.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as SplitButton from '#lib/components/ui/split-button/index.js';
</script>

<div class="flex flex-wrap items-center gap-4">
  <SplitButton.Root variant="tonal">
    <SplitButton.Leading aria-label="Save"><Icon icon={saveIcon} /></SplitButton.Leading>
    <SplitButton.Trailing aria-label="More options" />
  </SplitButton.Root>
  <SplitButton.Root variant="tonal">
    <SplitButton.Leading>Save</SplitButton.Leading>
    <SplitButton.Trailing aria-label="More options" />
  </SplitButton.Root>
</div>
```

## Disabled

Each button has its own `disabled` prop.

```svelte run
<script lang="ts">
  import * as SplitButton from '#lib/components/ui/split-button/index.js';
</script>

<SplitButton.Root>
  <SplitButton.Leading disabled>Publish</SplitButton.Leading>
  <SplitButton.Trailing aria-label="More options" />
</SplitButton.Root>
```
