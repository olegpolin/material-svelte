---
title: Navigation Menu
description: A collection of links for navigating websites.
doc: https://bits-ui.com/docs/components/navigation-menu
api: https://bits-ui.com/docs/components/navigation-menu#api-reference
material: https://m3.material.io/components/menus/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import errorIcon from '@material-symbols/svg-600/rounded/error.svg?raw';
  import pendingIcon from '@material-symbols/svg-600/rounded/pending.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
  import { navigationMenuTriggerStyle } from '#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';

  const start = [
    { title: 'Introduction', href: '/docs', description: 'Components for Svelte that you own.' },
    {
      title: 'Button',
      href: '/docs/components/button',
      description: 'Five sizes, six variants and two shapes.',
    },
  ];

  const components = [
    {
      title: 'Dropdown Menu',
      href: '/docs/components/dropdown-menu',
      description: 'A menu of actions, triggered by a button.',
    },
    {
      title: 'Popover',
      href: '/docs/components/popover',
      description: 'Rich content next to a button.',
    },
    {
      title: 'Hover Card',
      href: '/docs/components/hover-card',
      description: 'A preview of the content behind a link.',
    },
    {
      title: 'Tooltip',
      href: '/docs/components/tooltip',
      description: 'A short label for an element.',
    },
  ];
</script>

{#snippet item({ title, href, description }: (typeof components)[number])}
  <li>
    <NavigationMenu.Link {href} class="h-full items-start">
      <div>
        {title}
        <p>{description}</p>
      </div>
    </NavigationMenu.Link>
  </li>
{/snippet}

<div class="h-104 md:h-64">
  <NavigationMenu.Root>
    <NavigationMenu.List>
      <NavigationMenu.Item>
        <NavigationMenu.Trigger>Start</NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <ul class="grid w-56 md:w-72">
            {#each start as link (link.href)}
              {@render item(link)}
            {/each}
          </ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item>
        <NavigationMenu.Trigger>Components</NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <ul class="grid w-56 md:w-md md:grid-cols-2">
            {#each components as link (link.href)}
              {@render item(link)}
            {/each}
          </ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item class="hidden md:block">
        <NavigationMenu.Trigger>Status</NavigationMenu.Trigger>
        <NavigationMenu.Content>
          <ul class="grid w-48">
            <li>
              <NavigationMenu.Link href="#">
                <Icon icon={errorIcon} />
                Backlog
              </NavigationMenu.Link>
            </li>
            <li>
              <NavigationMenu.Link href="#">
                <Icon icon={pendingIcon} />
                To do
              </NavigationMenu.Link>
            </li>
            <li>
              <NavigationMenu.Link href="#" active>
                <Icon icon={checkCircleIcon} />
                Done
              </NavigationMenu.Link>
            </li>
          </ul>
        </NavigationMenu.Content>
      </NavigationMenu.Item>
      <NavigationMenu.Item class="hidden md:block">
        <NavigationMenu.Link href="/docs" class={navigationMenuTriggerStyle()}>
          Docs
        </NavigationMenu.Link>
      </NavigationMenu.Item>
    </NavigationMenu.List>
  </NavigationMenu.Root>
</div>
```

## Installation

<InstallCommand name="navigation-menu" />

## Usage

```svelte
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Item</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link href="/">Link</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

## Link

Use `navigationMenuTriggerStyle` for a link that looks like a trigger. Set `active` on the link of the current page.

```svelte run
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
  import { navigationMenuTriggerStyle } from '#lib/components/ui/navigation-menu/navigation-menu-trigger.svelte';
</script>

<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Link href="/docs/components" active class={navigationMenuTriggerStyle()}>
        Components
      </NavigationMenu.Link>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Link href="/docs" class={navigationMenuTriggerStyle()}>
        Docs
      </NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```

## Without viewport

Set `viewport` to `false` to open each panel below its own trigger.

```svelte run
<script lang="ts">
  import * as NavigationMenu from '#lib/components/ui/navigation-menu/index.js';
</script>

<div class="h-56">
  <NavigationMenu.Root viewport={false}>
    <NavigationMenu.List>
      {#each ['Products', 'Company'] as title (title)}
        <NavigationMenu.Item>
          <NavigationMenu.Trigger>{title}</NavigationMenu.Trigger>
          <NavigationMenu.Content>
            <ul class="grid w-48">
              {#each ['Overview', 'Careers', 'Contact'] as link (link)}
                <li><NavigationMenu.Link href="#">{link}</NavigationMenu.Link></li>
              {/each}
            </ul>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
      {/each}
    </NavigationMenu.List>
  </NavigationMenu.Root>
</div>
```
