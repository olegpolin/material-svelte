---
title: Drawer
description: A drawer component for Svelte.
doc: https://github.com/huntabyte/vaul-svelte
material: https://m3.material.io/components/bottom-sheets/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import linkIcon from '@material-symbols/svg-600/rounded/link.svg?raw';
  import personAddIcon from '@material-symbols/svg-600/rounded/person_add.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const actions = [
    { label: 'Share', icon: personAddIcon },
    { label: 'Get link', icon: linkIcon },
    { label: 'Edit name', icon: editIcon },
    { label: 'Delete collection', icon: deleteIcon },
  ];
</script>

<Drawer.Root>
  <Drawer.Trigger class={buttonVariants({ variant: 'tonal' })}>Open drawer</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Summer in Porto</Drawer.Title>
      <Drawer.Description>48 photos</Drawer.Description>
    </Drawer.Header>
    <div class="pb-6">
      {#each actions as action (action.label)}
        <Drawer.Close
          class="state-layer flex h-14 w-full cursor-pointer items-center gap-4 px-6 type-body-lg outline-none"
        >
          <Icon icon={action.icon} class="text-on-surface-variant" />
          {action.label}
        </Drawer.Close>
      {/each}
    </div>
  </Drawer.Content>
</Drawer.Root>
```

Drag the drawer down to close it. It is built on [Vaul Svelte](https://github.com/huntabyte/vaul-svelte). On large screens, use a [Sheet](/docs/components/sheet) or a [Dialog](/docs/components/dialog) instead.

## Installation

<InstallCommand name="drawer" />

## Usage

```svelte
<script lang="ts">
  import * as Drawer from '#lib/components/ui/drawer/index.js';
</script>

<Drawer.Root>
  <Drawer.Trigger>Open</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Are you sure?</Drawer.Title>
      <Drawer.Description>You can't undo this action.</Drawer.Description>
    </Drawer.Header>
    <Drawer.Footer>
      <Drawer.Close>Cancel</Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
```

## Position

Use the `direction` prop to set the side of the drawer. The default is `bottom`.

```svelte run
<script lang="ts">
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Drawer from '#lib/components/ui/drawer/index.js';

  const directions = ['top', 'right', 'bottom', 'left'] as const;
</script>

<div class="flex flex-wrap justify-center gap-2">
  {#each directions as direction (direction)}
    <Drawer.Root {direction}>
      <Drawer.Trigger class={buttonVariants({ variant: 'outlined', class: 'capitalize' })}>
        {direction}
      </Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Header>
          <Drawer.Title>Daily goal</Drawer.Title>
          <Drawer.Description>Choose how much you want to move each day.</Drawer.Description>
        </Drawer.Header>
        <p class="px-6 type-body-md">
          Thirty minutes a day is a good start. You can change your goal at any time.
        </p>
        <Drawer.Footer>
          <Drawer.Close class={buttonVariants()}>Save</Drawer.Close>
          <Drawer.Close class={buttonVariants({ variant: 'outlined' })}>Cancel</Drawer.Close>
        </Drawer.Footer>
      </Drawer.Content>
    </Drawer.Root>
  {/each}
</div>
```

## Snap points

Use `snapPoints` to stop the drawer at preset heights. Numbers from `0` to `1` are fractions of the screen, and strings can use `px`. Drag the drawer or tap its handle to go to the next height. By default the scrim only shows at the last height. Set `fadeFromIndex` to show it earlier.

```svelte run
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Drawer from '#lib/components/ui/drawer/index.js';

  const snapPoints = ['320px', 1];
  const stops = Array.from({ length: 16 }, (_, index) => ({
    id: index,
    name: `Stop ${index + 1}`,
    time: `10:${String(index * 3 + 10)}`,
  }));

  let activeSnapPoint = $state<string | number | null>('320px');
</script>

<Drawer.Root {snapPoints} fadeFromIndex={0} bind:activeSnapPoint>
  <Drawer.Trigger class={buttonVariants({ variant: 'tonal' })}>Show route</Drawer.Trigger>
  <Drawer.Content class="h-full data-[vaul-drawer-direction=bottom]:max-h-full">
    <Drawer.Header>
      <Drawer.Title>Bus 500</Drawer.Title>
      <Drawer.Description>Toward the beach</Drawer.Description>
    </Drawer.Header>
    <ul class={['px-6 pb-6', activeSnapPoint === 1 ? 'overflow-y-auto' : 'overflow-hidden']}>
      {#each stops as stop (stop.id)}
        <li class="flex h-14 items-center justify-between type-body-lg">
          {stop.name}
          <span class="type-label-lg text-on-surface-variant">{stop.time}</span>
        </li>
      {/each}
    </ul>
  </Drawer.Content>
</Drawer.Root>
```

## Non-modal

Set `modal={false}` to let people use the rest of the page while the drawer is open.

```svelte run
<script lang="ts">
  import playIcon from '@material-symbols/svg-600/rounded/play_arrow-fill.svg?raw';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Drawer.Root modal={false}>
  <Drawer.Trigger class={buttonVariants({ variant: 'tonal' })}>Show player</Drawer.Trigger>
  <Drawer.Content>
    <div class="flex items-center gap-4 px-6 pb-6">
      <div class="flex-1">
        <Drawer.Title>Slow Morning</Drawer.Title>
        <Drawer.Description>Ana Silva</Drawer.Description>
      </div>
      <Button size="icon-md" aria-label="Play"><Icon icon={playIcon} /></Button>
    </div>
  </Drawer.Content>
</Drawer.Root>
```

## Nested

Use `Drawer.NestedRoot` to open a drawer from another drawer.

```svelte run
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Drawer from '#lib/components/ui/drawer/index.js';
</script>

<Drawer.Root>
  <Drawer.Trigger class={buttonVariants({ variant: 'tonal' })}>Delivery</Drawer.Trigger>
  <Drawer.Content>
    <Drawer.Header>
      <Drawer.Title>Delivery</Drawer.Title>
      <Drawer.Description>Your order arrives today at 17:00.</Drawer.Description>
    </Drawer.Header>
    <Drawer.Footer>
      <Drawer.NestedRoot>
        <Drawer.Trigger class={buttonVariants()}>Change time</Drawer.Trigger>
        <Drawer.Content>
          <Drawer.Header>
            <Drawer.Title>Change time</Drawer.Title>
            <Drawer.Description>The next free time is 18:30.</Drawer.Description>
          </Drawer.Header>
          <Drawer.Footer>
            <Drawer.Close class={buttonVariants()}>Use 18:30</Drawer.Close>
          </Drawer.Footer>
        </Drawer.Content>
      </Drawer.NestedRoot>
      <Drawer.Close class={buttonVariants({ variant: 'outlined' })}>Close</Drawer.Close>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
```

## Responsive

Combine a drawer and a [Dialog](/docs/components/dialog) to show the drawer only on small screens. This uses a hook:

<InstallCommand name="is-mobile" />

```svelte run
<script lang="ts">
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import * as Drawer from '#lib/components/ui/drawer/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { IsMobile } from '#lib/hooks/is-mobile.svelte.js';

  const isMobile = new IsMobile();
  let open = $state(false);
</script>

{#snippet fields()}
  <div class="flex flex-col gap-4">
    <Input label="Name" value="Pedro Duarte" />
    <Input label="Username" value="@peduarte" />
  </div>
{/snippet}

<Button variant="tonal" onclick={() => (open = true)}>Edit profile</Button>

{#if isMobile.current}
  <Drawer.Root bind:open>
    <Drawer.Content>
      <Drawer.Header>
        <Drawer.Title>Edit profile</Drawer.Title>
      </Drawer.Header>
      <div class="px-6">{@render fields()}</div>
      <Drawer.Footer>
        <Button onclick={() => (open = false)}>Save</Button>
      </Drawer.Footer>
    </Drawer.Content>
  </Drawer.Root>
{:else}
  <Dialog.Root bind:open>
    <Dialog.Content class="max-w-100">
      <Dialog.Header>
        <Dialog.Title>Edit profile</Dialog.Title>
      </Dialog.Header>
      {@render fields()}
      <Dialog.Footer>
        <Dialog.Close class={buttonVariants({ variant: 'text' })}>Cancel</Dialog.Close>
        <Button variant="text" onclick={() => (open = false)}>Save</Button>
      </Dialog.Footer>
    </Dialog.Content>
  </Dialog.Root>
{/if}
```

## No handle

Use `showHandle={false}` on `Drawer.Content` to hide the drag handle, for example together with `dismissible={false}` on `Drawer.Root`. Such a drawer only closes when you set `open` to `false`.

```svelte run
<script lang="ts">
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Drawer from '#lib/components/ui/drawer/index.js';

  let open = $state(false);
</script>

<Drawer.Root bind:open dismissible={false}>
  <Drawer.Trigger class={buttonVariants({ variant: 'tonal' })}>Open drawer</Drawer.Trigger>
  <Drawer.Content showHandle={false}>
    <Drawer.Header>
      <Drawer.Title>Updated terms</Drawer.Title>
      <Drawer.Description>Read and accept the new terms to continue.</Drawer.Description>
    </Drawer.Header>
    <Drawer.Footer>
      <Button onclick={() => (open = false)}>Accept</Button>
    </Drawer.Footer>
  </Drawer.Content>
</Drawer.Root>
```
