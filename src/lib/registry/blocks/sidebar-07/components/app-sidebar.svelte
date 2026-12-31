<script lang="ts">
  import brushIcon from '@material-symbols/svg-600/rounded/brush.svg?raw';
  import mapIcon from '@material-symbols/svg-600/rounded/map.svg?raw';
  import menuBookIcon from '@material-symbols/svg-600/rounded/menu_book.svg?raw';
  import pieChartIcon from '@material-symbols/svg-600/rounded/pie_chart.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import smartToyIcon from '@material-symbols/svg-600/rounded/smart_toy.svg?raw';
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import type { ComponentProps } from 'svelte';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { clover8Leaf, cookie6Sided, sunny } from '#lib/registry/lib/shapes.js';
  import NavMain from './nav-main.svelte';
  import NavProjects from './nav-projects.svelte';
  import NavUser from './nav-user.svelte';
  import TeamSwitcher from './team-switcher.svelte';

  let {
    ref = $bindable(null),
    collapsible = 'icon',
    ...restProps
  }: ComponentProps<typeof Sidebar.Root> = $props();

  const data = {
    user: { name: 'Ana Costa', email: 'ana@example.com' },
    teams: [
      { name: 'Acme Inc.', plan: 'Enterprise', shape: sunny },
      { name: 'Studio Nine', plan: 'Startup', shape: clover8Leaf },
      { name: 'Side project', plan: 'Free', shape: cookie6Sided },
    ],
    navMain: [
      { title: 'Playground', icon: terminalIcon, items: ['History', 'Starred', 'Presets'] },
      { title: 'Models', icon: smartToyIcon, items: ['Genesis', 'Explorer', 'Quantum'] },
      {
        title: 'Documentation',
        icon: menuBookIcon,
        items: ['Introduction', 'Tutorials', 'Changelog'],
      },
      { title: 'Settings', icon: settingsIcon, items: ['General', 'Team', 'Billing', 'Limits'] },
    ],
    projects: [
      { name: 'Design engineering', icon: brushIcon },
      { name: 'Sales and marketing', icon: pieChartIcon },
      { name: 'Travel', icon: mapIcon },
    ],
  };
</script>

<Sidebar.Root bind:ref {collapsible} {...restProps}>
  <Sidebar.Header>
    <TeamSwitcher teams={data.teams} />
  </Sidebar.Header>
  <Sidebar.Content>
    <NavMain items={data.navMain} />
    <NavProjects projects={data.projects} />
  </Sidebar.Content>
  <Sidebar.Footer>
    <NavUser user={data.user} />
  </Sidebar.Footer>
  <Sidebar.Rail />
</Sidebar.Root>
