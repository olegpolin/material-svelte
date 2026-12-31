<script lang="ts">
  import notificationsIcon from '@material-symbols/svg-600/rounded/notifications.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
</script>

<AppBar.Root class="z-20 h-(--header-height) bg-surface-container">
  <AppBar.Leading><Sidebar.Trigger /></AppBar.Leading>
  <AppBar.Search placeholder="Search Acme" class="w-full max-w-180 bg-surface-container-highest" />
  <AppBar.Actions>
    <Button variant="text" size="icon-sm" aria-label="Notifications" class="max-sm:hidden">
      <Icon icon={notificationsIcon} />
    </Button>
    <Avatar.Root size="sm"><Avatar.Fallback>A</Avatar.Fallback></Avatar.Root>
  </AppBar.Actions>
</AppBar.Root>
