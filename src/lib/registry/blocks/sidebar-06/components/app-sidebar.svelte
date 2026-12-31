<script lang="ts">
  import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
  import groupIcon from '@material-symbols/svg-600/rounded/group.svg?raw';
  import menuBookIcon from '@material-symbols/svg-600/rounded/menu_book.svg?raw';
  import rocketLaunchIcon from '@material-symbols/svg-600/rounded/rocket_launch.svg?raw';
  import type { ComponentProps } from 'svelte';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { sunny } from '#lib/registry/lib/shapes.js';
  import NavMain from './nav-main.svelte';
  import SidebarOptInForm from './sidebar-opt-in-form.svelte';

  let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();

  const items = [
    {
      title: 'Getting started',
      icon: rocketLaunchIcon,
      items: ['Installation', 'Project structure'],
    },
    {
      title: 'Guides',
      icon: menuBookIcon,
      items: ['Routing', 'Data fetching', 'Rendering', 'Styling'],
    },
    { title: 'API reference', icon: codeIcon, items: ['Components', 'Functions', 'CLI'] },
    { title: 'Community', icon: groupIcon, items: ['Contribution guide', 'Showcase'] },
  ];
</script>

<Sidebar.Root bind:ref {...restProps}>
  <Sidebar.Header>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Sidebar.MenuButton size="lg">
          {#snippet child({ props })}
            <a href="##" {...props}>
              <span class="size-8 shrink-0 bg-primary" style:clip-path={sunny}></span>
              <span class="grid flex-1">
                <span class="truncate text-on-surface">Documentation</span>
                <span class="truncate type-body-sm">Version 2.1</span>
              </span>
            </a>
          {/snippet}
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Header>
  <Sidebar.Content>
    <NavMain {items} />
  </Sidebar.Content>
  <Sidebar.Footer>
    <SidebarOptInForm />
  </Sidebar.Footer>
  <Sidebar.Rail />
</Sidebar.Root>
