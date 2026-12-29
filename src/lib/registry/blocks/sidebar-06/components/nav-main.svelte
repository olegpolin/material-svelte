<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let { items }: { items: { title: string; icon: string; items: string[] }[] } = $props();

  const sidebar = Sidebar.useSidebar();
</script>

<Sidebar.Group>
  <Sidebar.Menu>
    {#each items as { title, icon, items: subItems } (title)}
      <Sidebar.MenuItem>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            {#snippet child({ props })}
              <Sidebar.MenuButton
                class="data-[state=open]:bg-secondary-container data-[state=open]:text-on-secondary-container"
                {...props}
              >
                <Icon {icon} />
                <span class="flex-1">{title}</span>
                <Icon icon={chevronRightIcon} class="size-5 rtl:-scale-x-100" />
              </Sidebar.MenuButton>
            {/snippet}
          </DropdownMenu.Trigger>
          <DropdownMenu.Content side={sidebar.isMobile ? 'bottom' : 'right'} class="min-w-48">
            {#each subItems as item (item)}
              <DropdownMenu.Item>{item}</DropdownMenu.Item>
            {/each}
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Sidebar.MenuItem>
    {/each}
  </Sidebar.Menu>
</Sidebar.Group>
