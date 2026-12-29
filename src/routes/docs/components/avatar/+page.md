---
title: Avatar
description: An image element with a fallback for representing the user.
doc: https://bits-ui.com/docs/components/avatar
api: https://bits-ui.com/docs/components/avatar#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';

  const photo = (id: string) =>
    `https://images.unsplash.com/photo-${id}?w=112&h=112&fit=crop&crop=faces`;
</script>

<div class="flex flex-wrap items-center justify-center gap-8">
  <Avatar.Root>
    <Avatar.Image src={photo('1494790108377-be9c29b29330')} alt="Ana" />
    <Avatar.Fallback>A</Avatar.Fallback>
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Fallback>B</Avatar.Fallback>
    <Avatar.Badge />
  </Avatar.Root>
  <Avatar.Group>
    <Avatar.Root>
      <Avatar.Image src={photo('1507003211169-0a1dd7228f2d')} alt="Carl" />
      <Avatar.Fallback>C</Avatar.Fallback>
    </Avatar.Root>
    <Avatar.Root>
      <Avatar.Image src={photo('1438761681033-6461ffad8d80')} alt="Dana" />
      <Avatar.Fallback>D</Avatar.Fallback>
    </Avatar.Root>
    <Avatar.GroupCount>+3</Avatar.GroupCount>
  </Avatar.Group>
</div>
```

## Installation

<InstallCommand name="avatar" />

## Usage

```svelte
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<Avatar.Root>
  <Avatar.Image src="/ana.jpg" alt="Ana" />
  <Avatar.Fallback>A</Avatar.Fallback>
</Avatar.Root>
```

The fallback is visible until the image is loaded.

## Size

Avatars are 40 pixels large by default.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
</script>

<div class="flex flex-wrap items-center gap-4">
  <Avatar.Root size="xs"><Avatar.Fallback>A</Avatar.Fallback></Avatar.Root>
  <Avatar.Root size="sm"><Avatar.Fallback>B</Avatar.Fallback></Avatar.Root>
  <Avatar.Root><Avatar.Fallback>C</Avatar.Fallback></Avatar.Root>
  <Avatar.Root size="lg"><Avatar.Fallback>D</Avatar.Fallback></Avatar.Root>
</div>
```

## Badge

Use `Avatar.Badge` for a status. It can also hold an icon.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex items-center gap-6">
  <Avatar.Root>
    <Avatar.Fallback>A</Avatar.Fallback>
    <Avatar.Badge />
  </Avatar.Root>
  <Avatar.Root>
    <Avatar.Fallback>B</Avatar.Fallback>
    <Avatar.Badge class="bg-tertiary" />
  </Avatar.Root>
  <Avatar.Root size="lg">
    <Avatar.Fallback>C</Avatar.Fallback>
    <Avatar.Badge><Icon icon={addIcon} /></Avatar.Badge>
  </Avatar.Root>
</div>
```

## Group

Use `Avatar.Group` to stack avatars and `Avatar.GroupCount` to show how many are left out.

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex flex-wrap items-center justify-center gap-8">
  <Avatar.Group>
    <Avatar.Root><Avatar.Fallback>A</Avatar.Fallback></Avatar.Root>
    <Avatar.Root><Avatar.Fallback>B</Avatar.Fallback></Avatar.Root>
    <Avatar.Root><Avatar.Fallback>C</Avatar.Fallback></Avatar.Root>
    <Avatar.GroupCount>+3</Avatar.GroupCount>
  </Avatar.Group>
  <Avatar.Group>
    <Avatar.Root size="sm"><Avatar.Fallback>A</Avatar.Fallback></Avatar.Root>
    <Avatar.Root size="sm"><Avatar.Fallback>B</Avatar.Fallback></Avatar.Root>
    <Avatar.GroupCount><Icon icon={addIcon} /></Avatar.GroupCount>
  </Avatar.Group>
</div>
```

The ring around the avatars has the color of the page. On another surface, set it with a class like `*:data-[slot=avatar]:ring-surface-container`.

## Shape

Clip an avatar with one of the [Material shapes](/docs/components/shapes) to make it more expressive.

```svelte run
<script lang="ts">
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { clover4Leaf, cookie9Sided, sunny } from '#lib/registry/lib/shapes.js';

  const people = [
    { name: 'Ana', id: '1494790108377-be9c29b29330', shape: cookie9Sided },
    { name: 'Carl', id: '1507003211169-0a1dd7228f2d', shape: clover4Leaf },
    { name: 'Eli', id: '1500648767791-00dcc994a43e', shape: sunny },
  ];
</script>

<div class="flex flex-wrap items-center gap-4">
  {#each people as { name, id, shape } (id)}
    <Avatar.Root size="lg" class="rounded-none" style="clip-path: {shape}">
      <Avatar.Image
        src="https://images.unsplash.com/photo-{id}?w=112&h=112&fit=crop&crop=faces"
        alt={name}
      />
      <Avatar.Fallback>{name[0]}</Avatar.Fallback>
    </Avatar.Root>
  {/each}
</div>
```

## Dropdown

An avatar can open a [dropdown menu](/docs/components/dropdown-menu).

```svelte run
<script lang="ts">
  import logoutIcon from '@material-symbols/svg-600/rounded/logout.svg?raw';
  import personIcon from '@material-symbols/svg-600/rounded/person.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="text" size="icon-sm" aria-label="Account">
        <Avatar.Root size="sm"><Avatar.Fallback>A</Avatar.Fallback></Avatar.Root>
      </Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content>
    <DropdownMenu.Group>
      <DropdownMenu.Item><Icon icon={personIcon} /> Profile</DropdownMenu.Item>
      <DropdownMenu.Item><Icon icon={settingsIcon} /> Settings</DropdownMenu.Item>
    </DropdownMenu.Group>
    <DropdownMenu.Separator />
    <DropdownMenu.Group>
      <DropdownMenu.Item variant="error"><Icon icon={logoutIcon} /> Log out</DropdownMenu.Item>
    </DropdownMenu.Group>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```
