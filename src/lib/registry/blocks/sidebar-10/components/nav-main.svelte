<script lang="ts">
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let {
    items,
  }: {
    items: { title: string; icon: string; activeIcon: string; badge?: number }[];
  } = $props();

  // svelte-ignore state_referenced_locally
  let active = $state(items[0].title);
</script>

<Sidebar.Group>
  <Sidebar.Menu>
    {#each items as { title, icon, activeIcon, badge } (title)}
      <Sidebar.MenuItem>
        <Sidebar.MenuButton
          isActive={active === title}
          tooltipContent={title}
          onclick={() => (active = title)}
        >
          <Icon icon={active === title ? activeIcon : icon} />
          <span>{title}</span>
        </Sidebar.MenuButton>
        {#if badge}
          <Sidebar.MenuBadge>{badge}</Sidebar.MenuBadge>
        {/if}
      </Sidebar.MenuItem>
    {/each}
  </Sidebar.Menu>
</Sidebar.Group>
