<script lang="ts">
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import linkIcon from '@material-symbols/svg-600/rounded/link.svg?raw';
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import openInNewIcon from '@material-symbols/svg-600/rounded/open_in_new.svg?raw';
  import starIcon from '@material-symbols/svg-600/rounded/star.svg?raw';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let { favorites }: { favorites: { name: string; icon: string }[] } = $props();
</script>

<Sidebar.Group>
  <Sidebar.GroupLabel>Favorites</Sidebar.GroupLabel>
  <Sidebar.Menu>
    {#each favorites as { name, icon } (name)}
      <Sidebar.MenuItem>
        <Sidebar.MenuButton size="sm">
          <Icon {icon} />
          <span>{name}</span>
        </Sidebar.MenuButton>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            {#snippet child({ props })}
              <Sidebar.MenuAction showOnHover aria-label="More" {...props}>
                <Icon icon={moreVertIcon} />
              </Sidebar.MenuAction>
            {/snippet}
          </DropdownMenu.Trigger>
          <DropdownMenu.Content>
            <DropdownMenu.Item><Icon icon={starIcon} />Remove from favorites</DropdownMenu.Item>
            <DropdownMenu.Item><Icon icon={linkIcon} />Copy link</DropdownMenu.Item>
            <DropdownMenu.Item><Icon icon={openInNewIcon} />Open in new tab</DropdownMenu.Item>
            <DropdownMenu.Item variant="error"><Icon icon={deleteIcon} />Delete</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Sidebar.MenuItem>
    {/each}
  </Sidebar.Menu>
</Sidebar.Group>
