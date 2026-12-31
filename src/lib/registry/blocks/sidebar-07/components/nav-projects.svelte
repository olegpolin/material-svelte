<script lang="ts">
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import folderOpenIcon from '@material-symbols/svg-600/rounded/folder_open.svg?raw';
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import shareIcon from '@material-symbols/svg-600/rounded/share.svg?raw';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let { projects }: { projects: { name: string; icon: string }[] } = $props();
</script>

<Sidebar.Group class="group-data-[collapsible=icon]:hidden">
  <Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
  <Sidebar.Menu>
    {#each projects as { name, icon } (name)}
      <Sidebar.MenuItem>
        <Sidebar.MenuButton>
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
            <DropdownMenu.Item><Icon icon={folderOpenIcon} />Open</DropdownMenu.Item>
            <DropdownMenu.Item><Icon icon={shareIcon} />Share</DropdownMenu.Item>
            <DropdownMenu.Item variant="error"><Icon icon={deleteIcon} />Delete</DropdownMenu.Item>
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Sidebar.MenuItem>
    {/each}
  </Sidebar.Menu>
</Sidebar.Group>
