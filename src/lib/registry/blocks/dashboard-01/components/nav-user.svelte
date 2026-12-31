<script lang="ts">
  import creditCardIcon from '@material-symbols/svg-600/rounded/credit_card.svg?raw';
  import logoutIcon from '@material-symbols/svg-600/rounded/logout.svg?raw';
  import notificationsIcon from '@material-symbols/svg-600/rounded/notifications.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import unfoldMoreIcon from '@material-symbols/svg-600/rounded/unfold_more.svg?raw';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let { user }: { user: { name: string; email: string } } = $props();
</script>

<Sidebar.Menu>
  <Sidebar.MenuItem>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Sidebar.MenuButton size="lg" {...props}>
            <Avatar.Root size="sm">
              <Avatar.Fallback>{user.name[0]}</Avatar.Fallback>
            </Avatar.Root>
            <span class="grid flex-1">
              <span class="truncate text-on-surface">{user.name}</span>
              <span class="truncate type-body-sm">{user.email}</span>
            </span>
            <Icon icon={unfoldMoreIcon} class="size-5" />
          </Sidebar.MenuButton>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content class="w-(--bits-dropdown-menu-anchor-width) min-w-56">
        <DropdownMenu.Group>
          <DropdownMenu.Item><Icon icon={settingsIcon} />Account</DropdownMenu.Item>
          <DropdownMenu.Item><Icon icon={creditCardIcon} />Billing</DropdownMenu.Item>
          <DropdownMenu.Item><Icon icon={notificationsIcon} />Notifications</DropdownMenu.Item>
        </DropdownMenu.Group>
        <DropdownMenu.Group>
          <DropdownMenu.Item><Icon icon={logoutIcon} />Sign out</DropdownMenu.Item>
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </Sidebar.MenuItem>
</Sidebar.Menu>
