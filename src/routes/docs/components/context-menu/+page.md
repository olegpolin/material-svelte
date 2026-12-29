---
title: Context Menu
description: Displays a menu of actions triggered by a right click.
doc: https://bits-ui.com/docs/components/context-menu
api: https://bits-ui.com/docs/components/context-menu#api-reference
material: https://m3.material.io/components/menus/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import arrowBackIcon from '@material-symbols/svg-600/rounded/arrow_back.svg?raw';
  import arrowForwardIcon from '@material-symbols/svg-600/rounded/arrow_forward.svg?raw';
  import buildIcon from '@material-symbols/svg-600/rounded/build.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import * as ContextMenu from '#lib/components/ui/context-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  let showBookmarks = $state(true);
</script>

<ContextMenu.Root>
  <ContextMenu.Trigger
    class="flex h-40 w-full max-w-xs items-center justify-center rounded-lg border border-dashed border-outline type-body-md text-on-surface-variant"
  >
    <span class="hidden pointer-fine:inline-block">Right click here</span>
    <span class="hidden pointer-coarse:inline-block">Long press here</span>
  </ContextMenu.Trigger>
  <ContextMenu.Content class="w-56">
    <ContextMenu.Group>
      <ContextMenu.Item>
        <Icon icon={arrowBackIcon} />
        Back
        <ContextMenu.Shortcut>⌘[</ContextMenu.Shortcut>
      </ContextMenu.Item>
      <ContextMenu.Item disabled>
        <Icon icon={arrowForwardIcon} />
        Forward
        <ContextMenu.Shortcut>⌘]</ContextMenu.Shortcut>
      </ContextMenu.Item>
      <ContextMenu.Item>
        <Icon icon={refreshIcon} />
        Reload
        <ContextMenu.Shortcut>⌘R</ContextMenu.Shortcut>
      </ContextMenu.Item>
    </ContextMenu.Group>
    <ContextMenu.Group>
      <ContextMenu.Sub>
        <ContextMenu.SubTrigger>
          <Icon icon={buildIcon} />
          More tools
        </ContextMenu.SubTrigger>
        <ContextMenu.SubContent>
          <ContextMenu.Item>Save page</ContextMenu.Item>
          <ContextMenu.Item>Name window</ContextMenu.Item>
          <ContextMenu.Item>Developer tools</ContextMenu.Item>
        </ContextMenu.SubContent>
      </ContextMenu.Sub>
      <ContextMenu.CheckboxItem bind:checked={showBookmarks}>
        Show bookmarks
      </ContextMenu.CheckboxItem>
    </ContextMenu.Group>
  </ContextMenu.Content>
</ContextMenu.Root>
```

## Installation

<InstallCommand name="context-menu" />

## Usage

```svelte
<script lang="ts">
  import * as ContextMenu from '#lib/components/ui/context-menu/index.js';
</script>

<ContextMenu.Root>
  <ContextMenu.Trigger>Right click here</ContextMenu.Trigger>
  <ContextMenu.Content>
    <ContextMenu.Item>Profile</ContextMenu.Item>
    <ContextMenu.Item>Billing</ContextMenu.Item>
    <ContextMenu.Item>Team</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu.Root>
```

The menu has the same parts, groups and variants as the [dropdown menu](/docs/components/dropdown-menu).

## Variant

Use `variant="vibrant"` on `ContextMenu.Content` for more emphasis.

```svelte run
<script lang="ts">
  import * as ContextMenu from '#lib/components/ui/context-menu/index.js';
</script>

<ContextMenu.Root>
  <ContextMenu.Trigger
    class="flex h-40 w-full max-w-xs items-center justify-center rounded-lg border border-dashed border-outline type-body-md text-on-surface-variant"
  >
    <span class="hidden pointer-fine:inline-block">Right click here</span>
    <span class="hidden pointer-coarse:inline-block">Long press here</span>
  </ContextMenu.Trigger>
  <ContextMenu.Content variant="vibrant" class="w-40">
    <ContextMenu.Item>Cut</ContextMenu.Item>
    <ContextMenu.Item>Copy</ContextMenu.Item>
    <ContextMenu.Item>Paste</ContextMenu.Item>
  </ContextMenu.Content>
</ContextMenu.Root>
```

## Checkboxes and radio group

Use `ContextMenu.CheckboxItem` for toggles and `ContextMenu.RadioItem` for exclusive choices.

```svelte run
<script lang="ts">
  import * as ContextMenu from '#lib/components/ui/context-menu/index.js';

  let showGrid = $state(true);
  let showRulers = $state(false);
  let zoom = $state('100');
</script>

<ContextMenu.Root>
  <ContextMenu.Trigger
    class="flex h-40 w-full max-w-xs items-center justify-center rounded-lg border border-dashed border-outline type-body-md text-on-surface-variant"
  >
    <span class="hidden pointer-fine:inline-block">Right click here</span>
    <span class="hidden pointer-coarse:inline-block">Long press here</span>
  </ContextMenu.Trigger>
  <ContextMenu.Content class="w-48">
    <ContextMenu.Group>
      <ContextMenu.CheckboxItem bind:checked={showGrid}>Show grid</ContextMenu.CheckboxItem>
      <ContextMenu.CheckboxItem bind:checked={showRulers}>Show rulers</ContextMenu.CheckboxItem>
    </ContextMenu.Group>
    <ContextMenu.RadioGroup bind:value={zoom}>
      <ContextMenu.Label>Zoom</ContextMenu.Label>
      <ContextMenu.RadioItem value="50">50%</ContextMenu.RadioItem>
      <ContextMenu.RadioItem value="100">100%</ContextMenu.RadioItem>
      <ContextMenu.RadioItem value="200">200%</ContextMenu.RadioItem>
    </ContextMenu.RadioGroup>
  </ContextMenu.Content>
</ContextMenu.Root>
```

## Error

Use `variant="error"` on an item for irreversible actions.

```svelte run
<script lang="ts">
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import shareIcon from '@material-symbols/svg-600/rounded/share.svg?raw';
  import * as ContextMenu from '#lib/components/ui/context-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<ContextMenu.Root>
  <ContextMenu.Trigger
    class="flex h-40 w-full max-w-xs items-center justify-center rounded-lg border border-dashed border-outline type-body-md text-on-surface-variant"
  >
    <span class="hidden pointer-fine:inline-block">Right click here</span>
    <span class="hidden pointer-coarse:inline-block">Long press here</span>
  </ContextMenu.Trigger>
  <ContextMenu.Content class="w-40">
    <ContextMenu.Group>
      <ContextMenu.Item>
        <Icon icon={editIcon} />
        Edit
      </ContextMenu.Item>
      <ContextMenu.Item>
        <Icon icon={shareIcon} />
        Share
      </ContextMenu.Item>
    </ContextMenu.Group>
    <ContextMenu.Group>
      <ContextMenu.Item variant="error">
        <Icon icon={deleteIcon} />
        Delete
      </ContextMenu.Item>
    </ContextMenu.Group>
  </ContextMenu.Content>
</ContextMenu.Root>
```
