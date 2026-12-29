---
title: Navigation Bar
description: Lets people switch between the main views of an app on smaller screens.
material: https://m3.material.io/components/navigation-bar/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import calendarFillIcon from '@material-symbols/svg-600/rounded/calendar_month-fill.svg?raw';
  import chatIcon from '@material-symbols/svg-600/rounded/chat_bubble.svg?raw';
  import chatFillIcon from '@material-symbols/svg-600/rounded/chat_bubble-fill.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import videocamIcon from '@material-symbols/svg-600/rounded/videocam.svg?raw';
  import videocamFillIcon from '@material-symbols/svg-600/rounded/videocam-fill.svg?raw';
  import * as NavigationBar from '#lib/components/ui/navigation-bar/index.js';

  const items = [
    { label: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon, badge: 3 },
    { label: 'Chat', icon: chatIcon, activeIcon: chatFillIcon, badge: true },
    { label: 'Meet', icon: videocamIcon, activeIcon: videocamFillIcon },
    { label: 'Calendar', icon: calendarIcon, activeIcon: calendarFillIcon },
  ];

  let active = $state('Inbox');
</script>

<div class="flex h-80 w-full max-w-sm flex-col overflow-hidden rounded-2xl bg-surface">
  <h3 class="flex-1 p-6 type-headline-sm">{active}</h3>
  <NavigationBar.Root>
    {#each items as { label, ...item } (label)}
      <NavigationBar.Item {...item} isActive={active === label} onclick={() => (active = label)}>
        {label}
      </NavigationBar.Item>
    {/each}
  </NavigationBar.Root>
</div>
```

## Installation

<InstallCommand name="navigation-bar" />

## Usage

```svelte
<script lang="ts">
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import * as NavigationBar from '#lib/components/ui/navigation-bar/index.js';
</script>

<NavigationBar.Root class="fixed inset-x-0 bottom-0">
  <NavigationBar.Item icon={inboxIcon} activeIcon={inboxFillIcon} isActive>
    Inbox
  </NavigationBar.Item>
</NavigationBar.Root>
```

Use a navigation bar for three to five destinations of the same importance. On larger screens, use a [navigation rail](/docs/components/navigation-rail).

## Links

Add `href` to render an item as a link. The active item gets `aria-current="page"`.

```svelte
<script lang="ts">
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import { page } from '$app/state';
  import * as NavigationBar from '#lib/components/ui/navigation-bar/index.js';
</script>

<NavigationBar.Item
  href="/home"
  icon={homeIcon}
  activeIcon={homeFillIcon}
  isActive={page.url.pathname === '/home'}
>
  Home
</NavigationBar.Item>
```

## Horizontal items

When the bar is 600 pixels or wider, the icon moves beside the label and the items stay in the center.

```svelte run
<script lang="ts">
  import exploreIcon from '@material-symbols/svg-600/rounded/explore.svg?raw';
  import exploreFillIcon from '@material-symbols/svg-600/rounded/explore-fill.svg?raw';
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import musicIcon from '@material-symbols/svg-600/rounded/library_music.svg?raw';
  import musicFillIcon from '@material-symbols/svg-600/rounded/library_music-fill.svg?raw';
  import * as NavigationBar from '#lib/components/ui/navigation-bar/index.js';

  const items = [
    { label: 'Home', icon: homeIcon, activeIcon: homeFillIcon },
    { label: 'Explore', icon: exploreIcon, activeIcon: exploreFillIcon },
    { label: 'Library', icon: musicIcon, activeIcon: musicFillIcon },
  ];

  let active = $state('Home');
</script>

<div class="no-scrollbar w-full overflow-x-auto">
  <NavigationBar.Root class="min-w-150">
    {#each items as { label, ...item } (label)}
      <NavigationBar.Item {...item} isActive={active === label} onclick={() => (active = label)}>
        {label}
      </NavigationBar.Item>
    {/each}
  </NavigationBar.Root>
</div>
```

## Badge

Use `badge` to show a count, or a dot with `badge={true}`.

```svelte run
<script lang="ts">
  import notificationsIcon from '@material-symbols/svg-600/rounded/notifications.svg?raw';
  import notificationsFillIcon from '@material-symbols/svg-600/rounded/notifications-fill.svg?raw';
  import personIcon from '@material-symbols/svg-600/rounded/person.svg?raw';
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import * as NavigationBar from '#lib/components/ui/navigation-bar/index.js';
</script>

<NavigationBar.Root class="max-w-xs">
  <NavigationBar.Item icon={searchIcon}>Search</NavigationBar.Item>
  <NavigationBar.Item
    icon={notificationsIcon}
    activeIcon={notificationsFillIcon}
    badge="99+"
    isActive
  >
    Alerts
  </NavigationBar.Item>
  <NavigationBar.Item icon={personIcon} badge>Profile</NavigationBar.Item>
</NavigationBar.Root>
```
