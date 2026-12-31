---
title: Item
description: A versatile component for displaying content with media, title, description, and actions.
material: https://m3.material.io/components/lists/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import bluetoothIcon from '@material-symbols/svg-600/rounded/bluetooth.svg?raw';
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import paletteIcon from '@material-symbols/svg-600/rounded/palette.svg?raw';
  import wifiIcon from '@material-symbols/svg-600/rounded/wifi.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';

  const settings = [
    { title: 'Network', description: 'Wi-Fi, mobile, hotspot', icon: wifiIcon },
    { title: 'Connected devices', description: 'Bluetooth, pairing', icon: bluetoothIcon },
    { title: 'Wallpaper and style', description: 'Colors, themed icons', icon: paletteIcon },
  ];
</script>

<Item.Group class="max-w-sm">
  {#each settings as { title, description, icon } (title)}
    <Item.Root variant="segmented" href="#installation">
      <Item.Media variant="icon"><Icon {icon} /></Item.Media>
      <Item.Content>
        <Item.Title>{title}</Item.Title>
        <Item.Description>{description}</Item.Description>
      </Item.Content>
      <Item.Actions><Icon icon={chevronRightIcon} /></Item.Actions>
    </Item.Root>
  {/each}
</Item.Group>
```

An item is a row of a Material list. Use `Item.Group` to make a list of items.

## Installation

<InstallCommand name="item" />

## Usage

```svelte
<script lang="ts">
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<Item.Root>
  <Item.Media />
  <Item.Content>
    <Item.Overline>Overline</Item.Overline>
    <Item.Title>Title</Item.Title>
    <Item.Description>Description</Item.Description>
  </Item.Content>
  <Item.Actions />
</Item.Root>
```

Use a [field](/docs/components/field) instead if the item is the label of a form control.

## Variant

`standard` items have no background. `segmented` items are separate surfaces with a small gap. The corners at the ends of the list are larger.

```svelte run
<script lang="ts">
  import draftIcon from '@material-symbols/svg-600/rounded/draft.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';

  const files = ['Budget', 'Proposal', 'Roadmap'];
</script>

<div class="grid w-full gap-6 sm:grid-cols-2">
  {#each ['standard', 'segmented'] as const as variant (variant)}
    <Item.Group>
      {#each files as file (file)}
        <Item.Root {variant} href="#variant">
          <Item.Media variant="icon"><Icon icon={draftIcon} /></Item.Media>
          <Item.Content><Item.Title>{file}</Item.Title></Item.Content>
        </Item.Root>
      {/each}
    </Item.Group>
  {/each}
</div>
```

## Lines

An item is 56, 72 or 88 pixels tall, for one, two or three lines of text. Add `items-start` when a long description takes the third line.

```svelte run
<script lang="ts">
  import mailIcon from '@material-symbols/svg-600/rounded/mail.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<Item.Group class="max-w-sm">
  <Item.Root variant="segmented">
    <Item.Media variant="icon"><Icon icon={mailIcon} /></Item.Media>
    <Item.Content>
      <Item.Title>One line</Item.Title>
    </Item.Content>
    <Item.Actions>12:30</Item.Actions>
  </Item.Root>
  <Item.Root variant="segmented">
    <Item.Media variant="icon"><Icon icon={mailIcon} /></Item.Media>
    <Item.Content>
      <Item.Title>Two lines</Item.Title>
      <Item.Description>Supporting text</Item.Description>
    </Item.Content>
    <Item.Actions>12:30</Item.Actions>
  </Item.Root>
  <Item.Root variant="segmented">
    <Item.Media variant="icon"><Icon icon={mailIcon} /></Item.Media>
    <Item.Content>
      <Item.Overline>Overline</Item.Overline>
      <Item.Title>Three lines</Item.Title>
      <Item.Description>Supporting text</Item.Description>
    </Item.Content>
    <Item.Actions>12:30</Item.Actions>
  </Item.Root>
</Item.Group>
```

## Media

`Item.Media` holds an avatar, or an icon, image or video when you set its `variant`.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<Item.Group class="max-w-sm">
  <Item.Root variant="segmented">
    <Item.Media>
      <Avatar.Root><Avatar.Fallback>A</Avatar.Fallback></Avatar.Root>
    </Item.Media>
    <Item.Content>
      <Item.Title>Avatar</Item.Title>
      <Item.Description>40 pixels</Item.Description>
    </Item.Content>
  </Item.Root>
  <Item.Root variant="segmented">
    <Item.Media variant="image">
      <img
        src="https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=112&h=112&fit=crop"
        alt="Forest"
      />
    </Item.Media>
    <Item.Content>
      <Item.Title>Image</Item.Title>
      <Item.Description>56 pixels</Item.Description>
    </Item.Content>
  </Item.Root>
  <Item.Root variant="segmented">
    <Item.Media variant="video">
      <img
        src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=200&h=112&fit=crop"
        alt="Lake"
      />
    </Item.Media>
    <Item.Content>
      <Item.Title>Video</Item.Title>
      <Item.Description>100 by 56 pixels</Item.Description>
    </Item.Content>
  </Item.Root>
</Item.Group>
```

## Interactive

Pass `href` to render a link, or `onclick` to render a button. Use the `child` snippet for any other element. The corners of interactive items change when they are hovered, focused and pressed.

```svelte
<Item.Root href="/inbox">...</Item.Root>

<Item.Root onclick={() => openInbox()}>...</Item.Root>
```

## Selection

Use `selected` to highlight an item.

```svelte run
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';

  const modes = ['Balanced', 'Performance', 'Battery saver'];
  let mode = $state('Balanced');
</script>

<Item.Group role="group" aria-label="Power mode" class="max-w-sm">
  {#each modes as name (name)}
    <Item.Root
      variant="segmented"
      selected={mode === name}
      aria-pressed={mode === name}
      onclick={() => (mode = name)}
    >
      <Item.Content><Item.Title>{name}</Item.Title></Item.Content>
      {#if mode === name}
        <Item.Actions><Icon icon={checkIcon} /></Item.Actions>
      {/if}
    </Item.Root>
  {/each}
</Item.Group>
```

To select more than one item, render a `<label>` with a [checkbox](/docs/components/checkbox).

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Item from '#lib/components/ui/item/index.js';

  let toppings = $state([
    { name: 'Basil', checked: true },
    { name: 'Mushrooms', checked: true },
    { name: 'Olives', checked: false },
  ]);
</script>

<Item.Group role="group" aria-label="Toppings" class="max-w-sm">
  {#each toppings as topping (topping.name)}
    <Item.Root variant="segmented" selected={topping.checked}>
      {#snippet child({ props })}
        <label {...props}>
          <Item.Content><Item.Title>{topping.name}</Item.Title></Item.Content>
          <Item.Actions><Checkbox bind:checked={topping.checked} /></Item.Actions>
        </label>
      {/snippet}
    </Item.Root>
  {/each}
</Item.Group>
```

## Disabled

```svelte run
<script lang="ts">
  import lockIcon from '@material-symbols/svg-600/rounded/lock.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<Item.Root variant="segmented" onclick={() => {}} disabled class="max-w-sm">
  <Item.Media variant="icon"><Icon icon={lockIcon} /></Item.Media>
  <Item.Content>
    <Item.Title>Screen lock</Item.Title>
    <Item.Description>Managed by your organization</Item.Description>
  </Item.Content>
</Item.Root>
```

## Separator

Use `Item.Separator` between standard items.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<Item.Group class="max-w-sm">
  <Item.Root>
    <Item.Content>
      <Item.Title>Weekly digest</Item.Title>
      <Item.Description>Every Monday</Item.Description>
    </Item.Content>
    <Item.Actions><Button variant="text">Edit</Button></Item.Actions>
  </Item.Root>
  <Item.Separator />
  <Item.Root>
    <Item.Content>
      <Item.Title>Product news</Item.Title>
      <Item.Description>Once a month</Item.Description>
    </Item.Content>
    <Item.Actions><Button variant="text">Edit</Button></Item.Actions>
  </Item.Root>
</Item.Group>
```

## Header

Use `Item.Header` and `Item.Footer` for content above and below the row.

```svelte run
<script lang="ts">
  import * as Item from '#lib/components/ui/item/index.js';

  const places = [
    { name: 'Forest', region: 'Bavaria', id: '1441974231531-c6227db76b6e' },
    { name: 'Lake', region: 'South Tyrol', id: '1501785888041-af3ef285b470' },
  ];
</script>

<div class="grid w-full max-w-md grid-cols-2 gap-2">
  {#each places as { name, region, id } (id)}
    <Item.Root variant="segmented" href="#header">
      <Item.Header>
        <img
          src="https://images.unsplash.com/photo-{id}?w=400&h=400&fit=crop"
          alt=""
          class="aspect-square w-full rounded-sm object-cover"
        />
      </Item.Header>
      <Item.Content>
        <Item.Title>{name}</Item.Title>
        <Item.Description>{region}</Item.Description>
      </Item.Content>
    </Item.Root>
  {/each}
</div>
```

## Size

Use `sm` for dense lists and `xs` inside menus.

```svelte run
<script lang="ts">
  import folderIcon from '@material-symbols/svg-600/rounded/folder.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
  {#each ['default', 'sm', 'xs'] as const as size (size)}
    <Item.Root variant="segmented" {size}>
      <Item.Media variant="icon"><Icon icon={folderIcon} /></Item.Media>
      <Item.Content><Item.Title>{size}</Item.Title></Item.Content>
    </Item.Root>
  {/each}
</div>
```
