<script lang="ts">
  import barChartFillIcon from '@material-symbols/svg-600/rounded/bar_chart-fill.svg?raw';
  import barChartIcon from '@material-symbols/svg-600/rounded/bar_chart.svg?raw';
  import dashboardFillIcon from '@material-symbols/svg-600/rounded/dashboard-fill.svg?raw';
  import dashboardIcon from '@material-symbols/svg-600/rounded/dashboard.svg?raw';
  import folderFillIcon from '@material-symbols/svg-600/rounded/folder-fill.svg?raw';
  import folderIcon from '@material-symbols/svg-600/rounded/folder.svg?raw';
  import groupFillIcon from '@material-symbols/svg-600/rounded/group-fill.svg?raw';
  import groupIcon from '@material-symbols/svg-600/rounded/group.svg?raw';
  import helpIcon from '@material-symbols/svg-600/rounded/help.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import type { ComponentProps } from 'svelte';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { softBurst } from '#lib/registry/lib/shapes.js';
  import NavMain from './nav-main.svelte';
  import NavSecondary from './nav-secondary.svelte';
  import NavUser from './nav-user.svelte';

  let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();

  const data = {
    user: { name: 'Ana Costa', email: 'ana@example.com' },
    navMain: [
      { title: 'Dashboard', icon: dashboardIcon, activeIcon: dashboardFillIcon },
      { title: 'Analytics', icon: barChartIcon, activeIcon: barChartFillIcon },
      { title: 'Projects', icon: folderIcon, activeIcon: folderFillIcon, badge: 16 },
      { title: 'Team', icon: groupIcon, activeIcon: groupFillIcon },
    ],
    navSecondary: [
      { title: 'Settings', icon: settingsIcon },
      { title: 'Help', icon: helpIcon },
    ],
  };
</script>

<Sidebar.Root bind:ref variant="inset" collapsible="icon" {...restProps}>
  <Sidebar.Header>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Sidebar.MenuButton size="lg">
          {#snippet child({ props })}
            <a href="##" {...props}>
              <span class="size-8 shrink-0 bg-primary" style:clip-path={softBurst}></span>
              <span class="grid flex-1">
                <span class="truncate text-on-surface">Acme Inc.</span>
                <span class="truncate type-body-sm">Enterprise</span>
              </span>
            </a>
          {/snippet}
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Header>
  <Sidebar.Content>
    <NavMain items={data.navMain} />
    <NavSecondary items={data.navSecondary} class="mt-auto" />
  </Sidebar.Content>
  <Sidebar.Footer>
    <NavUser user={data.user} />
  </Sidebar.Footer>
</Sidebar.Root>
