---
title: Sidebar
description: A composable, themeable and customizable sidebar component.
material: https://m3.material.io/components/navigation-drawer/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import calendarFillIcon from '@material-symbols/svg-600/rounded/calendar_month-fill.svg?raw';
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import settingsFillIcon from '@material-symbols/svg-600/rounded/settings-fill.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const items = [
    { title: 'Home', icon: homeIcon, activeIcon: homeFillIcon },
    { title: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon },
    { title: 'Calendar', icon: calendarIcon, activeIcon: calendarFillIcon },
    { title: 'Settings', icon: settingsIcon, activeIcon: settingsFillIcon },
  ];

  let active = $state('Home');
</script>

<div class="h-120 w-full overflow-hidden rounded-lg contain-layout">
  <Sidebar.Provider class="h-full min-h-0">
    <Sidebar.Root collapsible="icon" class="h-full">
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              {#each items as { title, icon, activeIcon } (title)}
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton
                    isActive={active === title}
                    tooltipContent={title}
                    onclick={() => (active = title)}
                  >
                    <Icon icon={active === title ? activeIcon : icon} />
                    <span>{title}</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
              {/each}
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
      </Sidebar.Content>
      <Sidebar.Rail />
    </Sidebar.Root>
    <Sidebar.Inset>
      <header class="flex h-16 items-center px-3">
        <Sidebar.Trigger />
      </header>
    </Sidebar.Inset>
  </Sidebar.Provider>
</div>
```

## Installation

<InstallCommand name="sidebar" />

## Usage

```svelte
<!-- src/routes/+layout.svelte -->
<script lang="ts">
  import AppSidebar from '#lib/components/app-sidebar.svelte';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let { children } = $props();
</script>

<Sidebar.Provider>
  <AppSidebar />
  <Sidebar.Inset>
    <Sidebar.Trigger />
    {@render children?.()}
  </Sidebar.Inset>
</Sidebar.Provider>
```

```svelte
<!-- src/lib/components/app-sidebar.svelte -->
<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<Sidebar.Root>
  <Sidebar.Header />
  <Sidebar.Content>
    <Sidebar.Group />
    <Sidebar.Group />
  </Sidebar.Content>
  <Sidebar.Footer />
</Sidebar.Root>
```

For a few main destinations, use a [navigation rail](/docs/components/navigation-rail).

## Structure

- `Sidebar.Provider` holds the open state. Wrap your app in it.
- `Sidebar.Root` is the sidebar. On small screens it opens as a [sheet](/docs/components/sheet).
- `Sidebar.Header` and `Sidebar.Footer` stay at the top and at the bottom.
- `Sidebar.Content` scrolls between them and holds one or more `Sidebar.Group`.
- `Sidebar.Menu` holds the items: `Sidebar.MenuItem` with `Sidebar.MenuButton`, `Sidebar.MenuAction`, `Sidebar.MenuBadge` and `Sidebar.MenuSub`.
- `Sidebar.Inset` holds the page.
- `Sidebar.Trigger` and `Sidebar.Rail` open and close the sidebar.

## Provider

- `open` (`boolean`): Open state of the sidebar. Bindable.
- `onOpenChange` (`(open: boolean) => void`): Called when the open state changes.

The open state is saved in the `sidebar_state` cookie. Press <kbd>Ctrl</kbd> <kbd>B</kbd> or <kbd>⌘</kbd> <kbd>B</kbd> to toggle the sidebar.

The sidebar is 280 pixels wide, or 80 pixels when it is collapsed to icons. Change the widths in `constants.ts`, or set `--sidebar-width` and `--sidebar-width-icon` for one sidebar.

```svelte
<Sidebar.Provider style="--sidebar-width: 22.5rem">
  <Sidebar.Root />
</Sidebar.Provider>
```

## Sidebar

- `side` (`left`, `right`): The side of the sidebar.

On phones the sidebar opens as a drawer with the same classes, so prefix classes for its position or height with `md:`.

- `variant` (`sidebar`, `floating`, `inset`): The look of the sidebar.
- `collapsible` (`offcanvas`, `icon`, `none`): Slides away, collapses to icons, or stays open.

### Floating

```svelte run
<script lang="ts">
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import calendarFillIcon from '@material-symbols/svg-600/rounded/calendar_month-fill.svg?raw';
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import settingsFillIcon from '@material-symbols/svg-600/rounded/settings-fill.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const items = [
    { title: 'Home', icon: homeIcon, activeIcon: homeFillIcon },
    { title: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon },
    { title: 'Calendar', icon: calendarIcon, activeIcon: calendarFillIcon },
    { title: 'Settings', icon: settingsIcon, activeIcon: settingsFillIcon },
  ];

  let active = $state('Home');
</script>

<div class="h-120 w-full overflow-hidden rounded-lg contain-layout">
  <Sidebar.Provider class="h-full min-h-0">
    <Sidebar.Root variant="floating" class="h-full">
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              {#each items as { title, icon, activeIcon } (title)}
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton isActive={active === title} onclick={() => (active = title)}>
                    <Icon icon={active === title ? activeIcon : icon} />
                    <span>{title}</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
              {/each}
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
      </Sidebar.Content>
      <Sidebar.Rail />
    </Sidebar.Root>
    <Sidebar.Inset>
      <header class="flex h-16 items-center px-3">
        <Sidebar.Trigger />
      </header>
    </Sidebar.Inset>
  </Sidebar.Provider>
</div>
```

### Inset

```svelte run
<script lang="ts">
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import calendarFillIcon from '@material-symbols/svg-600/rounded/calendar_month-fill.svg?raw';
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import settingsFillIcon from '@material-symbols/svg-600/rounded/settings-fill.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const items = [
    { title: 'Home', icon: homeIcon, activeIcon: homeFillIcon },
    { title: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon },
    { title: 'Calendar', icon: calendarIcon, activeIcon: calendarFillIcon },
    { title: 'Settings', icon: settingsIcon, activeIcon: settingsFillIcon },
  ];

  let active = $state('Home');
</script>

<div class="h-120 w-full overflow-hidden rounded-lg contain-layout">
  <Sidebar.Provider class="h-full min-h-0">
    <Sidebar.Root variant="inset" class="h-full">
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              {#each items as { title, icon, activeIcon } (title)}
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton isActive={active === title} onclick={() => (active = title)}>
                    <Icon icon={active === title ? activeIcon : icon} />
                    <span>{title}</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
              {/each}
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
      </Sidebar.Content>
      <Sidebar.Rail />
    </Sidebar.Root>
    <Sidebar.Inset>
      <header class="flex h-16 items-center px-3">
        <Sidebar.Trigger />
      </header>
    </Sidebar.Inset>
  </Sidebar.Provider>
</div>
```

## Menu button

`Sidebar.MenuButton` renders a button. Use the `child` snippet to render a link, and `isActive` to mark the current page.

```svelte
<Sidebar.MenuButton isActive>
  {#snippet child({ props })}
    <a href="/home" {...props}>
      <Icon icon={homeFillIcon} />
      <span>Home</span>
    </a>
  {/snippet}
</Sidebar.MenuButton>
```

Items are 56 pixels high. Use `size="sm"` for denser items of 40 pixels, and `size="lg"` for items with two lines.

```svelte run
<script lang="ts">
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import calendarFillIcon from '@material-symbols/svg-600/rounded/calendar_month-fill.svg?raw';
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import settingsFillIcon from '@material-symbols/svg-600/rounded/settings-fill.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const items = [
    { title: 'Home', icon: homeIcon, activeIcon: homeFillIcon },
    { title: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon },
    { title: 'Calendar', icon: calendarIcon, activeIcon: calendarFillIcon },
    { title: 'Settings', icon: settingsIcon, activeIcon: settingsFillIcon },
  ];

  let active = $state('Home');
</script>

<div class="h-96 w-full overflow-hidden rounded-lg contain-layout">
  <Sidebar.Provider class="h-full min-h-0">
    <Sidebar.Root collapsible="icon" class="h-full">
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Workspace</Sidebar.GroupLabel>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              {#each items as { title, icon, activeIcon } (title)}
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton
                    size="sm"
                    isActive={active === title}
                    tooltipContent={title}
                    onclick={() => (active = title)}
                  >
                    <Icon icon={active === title ? activeIcon : icon} />
                    <span>{title}</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
              {/each}
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
      </Sidebar.Content>
      <Sidebar.Rail />
    </Sidebar.Root>
    <Sidebar.Inset>
      <header class="flex h-16 items-center px-3">
        <Sidebar.Trigger />
      </header>
    </Sidebar.Inset>
  </Sidebar.Provider>
</div>
```

## Badge and action

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import archiveIcon from '@material-symbols/svg-600/rounded/archive.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import moreHorizIcon from '@material-symbols/svg-600/rounded/more_horiz.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<div class="h-80 w-full overflow-hidden rounded-lg contain-layout">
  <Sidebar.Provider class="h-full min-h-0">
    <Sidebar.Root class="h-full">
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.GroupLabel>Mail</Sidebar.GroupLabel>
          <Sidebar.GroupAction aria-label="Add label"><Icon icon={addIcon} /></Sidebar.GroupAction>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.MenuButton isActive>
                <Icon icon={inboxIcon} />
                <span>Inbox</span>
              </Sidebar.MenuButton>
              <Sidebar.MenuBadge>24</Sidebar.MenuBadge>
            </Sidebar.MenuItem>
            <Sidebar.MenuItem>
              <Sidebar.MenuButton>
                <Icon icon={archiveIcon} />
                <span>Archive</span>
              </Sidebar.MenuButton>
              <Sidebar.MenuAction aria-label="More" showOnHover>
                <Icon icon={moreHorizIcon} />
              </Sidebar.MenuAction>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.Group>
      </Sidebar.Content>
    </Sidebar.Root>
    <Sidebar.Inset>
      <header class="flex h-16 items-center px-3">
        <Sidebar.Trigger />
      </header>
    </Sidebar.Inset>
  </Sidebar.Provider>
</div>
```

## Submenu

Wrap an item in [Collapsible](/docs/components/collapsible) to open and close its submenu.

```svelte run
<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import folderIcon from '@material-symbols/svg-600/rounded/folder.svg?raw';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  const folders = [
    { title: 'Travel', items: ['Lisbon', 'Kyoto', 'Oslo'] },
    { title: 'Recipes', items: ['Breakfast', 'Dinner'] },
  ];
</script>

<div class="h-120 w-full overflow-hidden rounded-lg contain-layout">
  <Sidebar.Provider class="h-full min-h-0">
    <Sidebar.Root class="h-full">
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.Menu>
            {#each folders as folder, index (folder.title)}
              <Collapsible.Root open={index === 0} class="group/collapsible">
                <Sidebar.MenuItem>
                  <Collapsible.Trigger>
                    {#snippet child({ props })}
                      <Sidebar.MenuButton {...props}>
                        <Icon icon={folderIcon} />
                        <span>{folder.title}</span>
                        <Icon
                          icon={chevronRightIcon}
                          class="ms-auto transition-transform spring-fast group-data-open/collapsible:rotate-90 rtl:rotate-180 rtl:group-data-open/collapsible:rotate-90"
                        />
                      </Sidebar.MenuButton>
                    {/snippet}
                  </Collapsible.Trigger>
                  <Collapsible.Content>
                    <Sidebar.MenuSub>
                      {#each folder.items as item (item)}
                        <Sidebar.MenuSubItem>
                          <Sidebar.MenuSubButton href="##" isActive={item === 'Lisbon'}>
                            <span>{item}</span>
                          </Sidebar.MenuSubButton>
                        </Sidebar.MenuSubItem>
                      {/each}
                    </Sidebar.MenuSub>
                  </Collapsible.Content>
                </Sidebar.MenuItem>
              </Collapsible.Root>
            {/each}
          </Sidebar.Menu>
        </Sidebar.Group>
      </Sidebar.Content>
    </Sidebar.Root>
    <Sidebar.Inset>
      <header class="flex h-16 items-center px-3">
        <Sidebar.Trigger />
      </header>
    </Sidebar.Inset>
  </Sidebar.Provider>
</div>
```

## Header and footer

```svelte run
<script lang="ts">
  import unfoldMoreIcon from '@material-symbols/svg-600/rounded/unfold_more.svg?raw';
  import starIcon from '@material-symbols/svg-600/rounded/star.svg?raw';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<div class="h-96 w-full overflow-hidden rounded-lg contain-layout">
  <Sidebar.Provider class="h-full min-h-0">
    <Sidebar.Root collapsible="icon" class="h-full">
      <Sidebar.Content>
        <Sidebar.Group>
          <Sidebar.Menu>
            <Sidebar.MenuItem>
              <Sidebar.MenuButton tooltipContent="Starred">
                <Icon icon={starIcon} />
                <span>Starred</span>
              </Sidebar.MenuButton>
            </Sidebar.MenuItem>
          </Sidebar.Menu>
        </Sidebar.Group>
      </Sidebar.Content>
      <Sidebar.Footer>
        <Sidebar.Menu>
          <Sidebar.MenuItem>
            <DropdownMenu.Root>
              <DropdownMenu.Trigger>
                {#snippet child({ props })}
                  <Sidebar.MenuButton size="lg" {...props}>
                    <Avatar.Root>
                      <Avatar.Fallback>MR</Avatar.Fallback>
                    </Avatar.Root>
                    <span class="flex min-w-0 flex-1 flex-col">
                      <span class="truncate text-on-surface">Maya Reyes</span>
                      <span class="truncate type-body-sm">maya@example.com</span>
                    </span>
                    <Icon icon={unfoldMoreIcon} class="me-2" />
                  </Sidebar.MenuButton>
                {/snippet}
              </DropdownMenu.Trigger>
              <DropdownMenu.Content side="top" align="start">
                <DropdownMenu.Item>Account</DropdownMenu.Item>
                <DropdownMenu.Item>Settings</DropdownMenu.Item>
                <DropdownMenu.Item>Sign out</DropdownMenu.Item>
              </DropdownMenu.Content>
            </DropdownMenu.Root>
          </Sidebar.MenuItem>
        </Sidebar.Menu>
      </Sidebar.Footer>
    </Sidebar.Root>
    <Sidebar.Inset>
      <header class="flex h-16 items-center px-3">
        <Sidebar.Trigger />
      </header>
    </Sidebar.Inset>
  </Sidebar.Provider>
</div>
```

## Skeleton

Use `Sidebar.MenuSkeleton` while the items load.

```svelte
<Sidebar.Menu>
  {#each { length: 5 }, index (index)}
    <Sidebar.MenuItem>
      <Sidebar.MenuSkeleton showIcon />
    </Sidebar.MenuItem>
  {/each}
</Sidebar.Menu>
```

## useSidebar

Call `useSidebar` in a component inside the provider to read or change the state. It returns a class instance, so do not destructure it.

```svelte
<script lang="ts">
  import { useSidebar } from '#lib/components/ui/sidebar/index.js';

  const sidebar = useSidebar();
</script>

<button onclick={sidebar.toggle}>{sidebar.open ? 'Close' : 'Open'}</button>
```

- `state` (`expanded`, `collapsed`): The state of the sidebar.
- `open` (`boolean`): Whether the sidebar is open.
- `setOpen` (`(open: boolean) => void`): Opens or closes the sidebar.
- `openMobile` (`boolean`): Whether the sheet is open.
- `setOpenMobile` (`(open: boolean) => void`): Opens or closes the sheet.
- `isMobile` (`boolean`): Whether the screen is small.
- `toggle` (`() => void`): Toggles the sidebar or the sheet.
