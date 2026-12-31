---
title: Navigation Rail
description: Lets people switch between the main views of an app on medium and large screens.
material: https://m3.material.io/components/navigation-rail/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import draftIcon from '@material-symbols/svg-600/rounded/draft.svg?raw';
  import draftFillIcon from '@material-symbols/svg-600/rounded/draft-fill.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import sendIcon from '@material-symbols/svg-600/rounded/send.svg?raw';
  import sendFillIcon from '@material-symbols/svg-600/rounded/send-fill.svg?raw';
  import starIcon from '@material-symbols/svg-600/rounded/star.svg?raw';
  import starFillIcon from '@material-symbols/svg-600/rounded/star-fill.svg?raw';
  import { Fab } from '#lib/components/ui/fab/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as NavigationRail from '#lib/components/ui/navigation-rail/index.js';

  const items = [
    { label: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon, badge: 24 },
    { label: 'Starred', icon: starIcon, activeIcon: starFillIcon },
    { label: 'Sent', icon: sendIcon, activeIcon: sendFillIcon },
    { label: 'Drafts', icon: draftIcon, activeIcon: draftFillIcon, badge: true },
  ];

  let active = $state('Inbox');
  let expanded = $state(false);
</script>

<div class="flex h-150 w-full overflow-hidden rounded-lg bg-surface">
  <NavigationRail.Root bind:expanded>
    <NavigationRail.Header>
      <NavigationRail.Trigger />
      <Fab label="Compose" {expanded} aria-label="Compose"><Icon icon={editIcon} /></Fab>
    </NavigationRail.Header>
    <NavigationRail.Content>
      {#each items as { label, ...item } (label)}
        <NavigationRail.Item {...item} isActive={active === label} onclick={() => (active = label)}>
          {label}
        </NavigationRail.Item>
      {/each}
    </NavigationRail.Content>
  </NavigationRail.Root>
  <div class="m-3 ms-0 flex-1 rounded-xl bg-surface-container-low p-6">
    <h3 class="type-title-lg">{active}</h3>
  </div>
</div>
```

## Installation

<InstallCommand name="navigation-rail" />

## Usage

```svelte
<script lang="ts">
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import * as NavigationRail from '#lib/components/ui/navigation-rail/index.js';
</script>

<NavigationRail.Root class="h-svh">
  <NavigationRail.Header>
    <NavigationRail.Trigger />
  </NavigationRail.Header>
  <NavigationRail.Content>
    <NavigationRail.Item icon={inboxIcon} activeIcon={inboxFillIcon} isActive>
      Inbox
    </NavigationRail.Item>
  </NavigationRail.Content>
</NavigationRail.Root>
```

The rail is 96 pixels wide. Expanded, it is as wide as its content, between 220 and 360 pixels. Use `bind:expanded` to control it.

## Links

Add `href` to render an item as a link. The active item gets `aria-current="page"`.

```svelte
<script lang="ts">
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import { page } from '$app/state';
  import * as NavigationRail from '#lib/components/ui/navigation-rail/index.js';
</script>

<NavigationRail.Item
  href="/home"
  icon={homeIcon}
  activeIcon={homeFillIcon}
  isActive={page.url.pathname === '/home'}
>
  Home
</NavigationRail.Item>
```

## Sections

Use `NavigationRail.Label` to name a group of items. Labels are hidden while the rail is collapsed.

```svelte run
<script lang="ts">
  import folderIcon from '@material-symbols/svg-600/rounded/folder.svg?raw';
  import folderFillIcon from '@material-symbols/svg-600/rounded/folder-fill.svg?raw';
  import imageIcon from '@material-symbols/svg-600/rounded/image.svg?raw';
  import scheduleIcon from '@material-symbols/svg-600/rounded/schedule.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import * as NavigationRail from '#lib/components/ui/navigation-rail/index.js';
</script>

<div class="h-140 overflow-hidden rounded-lg">
  <NavigationRail.Root expanded>
    <NavigationRail.Header>
      <NavigationRail.Trigger />
    </NavigationRail.Header>
    <NavigationRail.Content>
      <NavigationRail.Item icon={folderIcon} activeIcon={folderFillIcon} isActive>
        My files
      </NavigationRail.Item>
      <NavigationRail.Item icon={scheduleIcon}>Recent</NavigationRail.Item>
      <NavigationRail.Label>File types</NavigationRail.Label>
      <NavigationRail.Item icon={descriptionIcon}>Documents</NavigationRail.Item>
      <NavigationRail.Item icon={imageIcon}>Images</NavigationRail.Item>
    </NavigationRail.Content>
  </NavigationRail.Root>
</div>
```

## Centered

On tablets, center the items to make them easier to reach. The header stays at the top.

```svelte run
<script lang="ts">
  import exploreIcon from '@material-symbols/svg-600/rounded/explore.svg?raw';
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import musicIcon from '@material-symbols/svg-600/rounded/library_music.svg?raw';
  import * as NavigationRail from '#lib/components/ui/navigation-rail/index.js';
</script>

<div class="h-120 overflow-hidden rounded-lg">
  <NavigationRail.Root>
    <NavigationRail.Content class="justify-center-safe">
      <NavigationRail.Item icon={homeIcon} activeIcon={homeFillIcon} isActive>
        Home
      </NavigationRail.Item>
      <NavigationRail.Item icon={exploreIcon}>Explore</NavigationRail.Item>
      <NavigationRail.Item icon={musicIcon}>Library</NavigationRail.Item>
    </NavigationRail.Content>
  </NavigationRail.Root>
</div>
```

## Modal

Put an expanded rail in a [sheet](/docs/components/sheet) to show it above the page.

```svelte run
<script lang="ts">
  import menuIcon from '@material-symbols/svg-600/rounded/menu.svg?raw';
  import menuOpenIcon from '@material-symbols/svg-600/rounded/menu_open.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import sendIcon from '@material-symbols/svg-600/rounded/send.svg?raw';
  import starIcon from '@material-symbols/svg-600/rounded/star.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as NavigationRail from '#lib/components/ui/navigation-rail/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';

  let open = $state(false);
</script>

<Button variant="tonal" onclick={() => (open = true)}>
  <Icon icon={menuIcon} data-icon="inline-start" />
  Open navigation
</Button>

<Sheet.Root bind:open>
  <Sheet.Content
    side="left"
    showCloseButton={false}
    class="w-auto bg-surface-container p-0 shadow-sm"
  >
    <Sheet.Title class="sr-only">Navigation</Sheet.Title>
    <NavigationRail.Root expanded class="bg-transparent">
      <NavigationRail.Header>
        <Button
          variant="text"
          size="icon-sm"
          aria-label="Close navigation"
          class="my-1 ms-7"
          onclick={() => (open = false)}
        >
          <Icon icon={menuOpenIcon} />
        </Button>
      </NavigationRail.Header>
      <NavigationRail.Content>
        <NavigationRail.Item icon={inboxIcon} activeIcon={inboxFillIcon} badge={24} isActive>
          Inbox
        </NavigationRail.Item>
        <NavigationRail.Item icon={starIcon}>Starred</NavigationRail.Item>
        <NavigationRail.Item icon={sendIcon}>Sent</NavigationRail.Item>
      </NavigationRail.Content>
    </NavigationRail.Root>
  </Sheet.Content>
</Sheet.Root>
```
