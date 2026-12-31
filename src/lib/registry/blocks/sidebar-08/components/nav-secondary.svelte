<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let {
    ref = $bindable(null),
    items,
    ...restProps
  }: ComponentProps<typeof Sidebar.Group> & {
    items: { title: string; icon: string }[];
  } = $props();
</script>

<Sidebar.Group bind:ref {...restProps}>
  <Sidebar.GroupContent>
    <Sidebar.Menu>
      {#each items as { title, icon } (title)}
        <Sidebar.MenuItem>
          <Sidebar.MenuButton size="sm">
            <Icon {icon} />
            <span>{title}</span>
          </Sidebar.MenuButton>
        </Sidebar.MenuItem>
      {/each}
    </Sidebar.Menu>
  </Sidebar.GroupContent>
</Sidebar.Group>
