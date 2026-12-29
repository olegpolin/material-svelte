<script lang="ts">
  import brushIcon from '@material-symbols/svg-600/rounded/brush.svg?raw';
  import calendarMonthIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import calendarMonthFillIcon from '@material-symbols/svg-600/rounded/calendar_month-fill.svg?raw';
  import groupIcon from '@material-symbols/svg-600/rounded/group.svg?raw';
  import groupFillIcon from '@material-symbols/svg-600/rounded/group-fill.svg?raw';
  import helpIcon from '@material-symbols/svg-600/rounded/help.svg?raw';
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import homeFillIcon from '@material-symbols/svg-600/rounded/home-fill.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import mapIcon from '@material-symbols/svg-600/rounded/map.svg?raw';
  import pieChartIcon from '@material-symbols/svg-600/rounded/pie_chart.svg?raw';
  import sendIcon from '@material-symbols/svg-600/rounded/send.svg?raw';
  import type { ComponentProps } from 'svelte';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { cookie7Sided } from '#lib/registry/lib/shapes.js';
  import NavMain from './nav-main.svelte';
  import NavProjects from './nav-projects.svelte';
  import NavSecondary from './nav-secondary.svelte';
  import NavUser from './nav-user.svelte';

  let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();

  const data = {
    user: { name: 'Ana Costa', email: 'ana@example.com' },
    navMain: [
      { title: 'Home', icon: homeIcon, activeIcon: homeFillIcon },
      { title: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon, badge: 12 },
      { title: 'Calendar', icon: calendarMonthIcon, activeIcon: calendarMonthFillIcon },
      { title: 'People', icon: groupIcon, activeIcon: groupFillIcon },
    ],
    projects: [
      { name: 'Design engineering', icon: brushIcon },
      { name: 'Sales and marketing', icon: pieChartIcon },
      { name: 'Travel', icon: mapIcon },
    ],
    navSecondary: [
      { title: 'Help', icon: helpIcon },
      { title: 'Send feedback', icon: sendIcon },
    ],
  };
</script>

<Sidebar.Root bind:ref variant="inset" {...restProps}>
  <Sidebar.Header>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Sidebar.MenuButton size="lg">
          {#snippet child({ props })}
            <a href="##" {...props}>
              <span class="size-8 shrink-0 bg-primary" style:clip-path={cookie7Sided}></span>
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
    <NavProjects projects={data.projects} />
    <NavSecondary items={data.navSecondary} class="mt-auto" />
  </Sidebar.Content>
  <Sidebar.Footer>
    <NavUser user={data.user} />
  </Sidebar.Footer>
</Sidebar.Root>
