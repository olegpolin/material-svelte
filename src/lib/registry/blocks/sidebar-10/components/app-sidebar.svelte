<script lang="ts">
  import analyticsIcon from '@material-symbols/svg-600/rounded/analytics.svg?raw';
  import calendarMonthIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import calendarMonthFillIcon from '@material-symbols/svg-600/rounded/calendar_month-fill.svg?raw';
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import fitnessCenterIcon from '@material-symbols/svg-600/rounded/fitness_center.svg?raw';
  import flightIcon from '@material-symbols/svg-600/rounded/flight.svg?raw';
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import menuBookIcon from '@material-symbols/svg-600/rounded/menu_book.svg?raw';
  import restaurantIcon from '@material-symbols/svg-600/rounded/restaurant.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import workIcon from '@material-symbols/svg-600/rounded/work.svg?raw';
  import type { ComponentProps } from 'svelte';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { clover4Leaf, cookie9Sided, gem } from '#lib/registry/lib/shapes.js';
  import NavFavorites from './nav-favorites.svelte';
  import NavMain from './nav-main.svelte';
  import NavSecondary from './nav-secondary.svelte';
  import NavWorkspaces from './nav-workspaces.svelte';
  import TeamSwitcher from './team-switcher.svelte';

  let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();

  const data = {
    teams: [
      { name: 'Acme Inc.', plan: 'Enterprise', shape: clover4Leaf },
      { name: 'Studio Nine', plan: 'Startup', shape: cookie9Sided },
      { name: 'Side project', plan: 'Free', shape: gem },
    ],
    navMain: [
      { title: 'Home', icon: homeIcon, activeIcon: homeFillIcon },
      { title: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon, badge: 10 },
      { title: 'Calendar', icon: calendarMonthIcon, activeIcon: calendarMonthFillIcon },
    ],
    favorites: [
      { name: 'Project tracker', icon: analyticsIcon },
      { name: 'Family recipes', icon: restaurantIcon },
      { name: 'Workout plan', icon: fitnessCenterIcon },
      { name: 'Reading list', icon: menuBookIcon },
    ],
    workspaces: [
      { name: 'Personal', icon: homeIcon, pages: ['Journal', 'Health', 'Goals'] },
      { name: 'Work', icon: workIcon, pages: ['Career', 'Skills', 'Contacts'] },
      { name: 'Travel', icon: flightIcon, pages: ['Trip planner', 'Bucket list', 'Packing list'] },
    ],
    navSecondary: [
      { title: 'Settings', icon: settingsIcon },
      { title: 'Trash', icon: deleteIcon },
    ],
  };
</script>

<Sidebar.Root bind:ref {...restProps}>
  <Sidebar.Header>
    <TeamSwitcher teams={data.teams} />
  </Sidebar.Header>
  <Sidebar.Content>
    <NavMain items={data.navMain} />
    <NavFavorites favorites={data.favorites} />
    <NavWorkspaces workspaces={data.workspaces} />
    <NavSecondary items={data.navSecondary} class="mt-auto" />
  </Sidebar.Content>
  <Sidebar.Rail />
</Sidebar.Root>
