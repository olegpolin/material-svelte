<script lang="ts">
  import contentCopyIcon from '@material-symbols/svg-600/rounded/content_copy.svg?raw';
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import downloadIcon from '@material-symbols/svg-600/rounded/download.svg?raw';
  import driveFileMoveIcon from '@material-symbols/svg-600/rounded/drive_file_move.svg?raw';
  import historyIcon from '@material-symbols/svg-600/rounded/history.svg?raw';
  import linkIcon from '@material-symbols/svg-600/rounded/link.svg?raw';
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import notificationsIcon from '@material-symbols/svg-600/rounded/notifications.svg?raw';
  import starIcon from '@material-symbols/svg-600/rounded/star.svg?raw';
  import starFillIcon from '@material-symbols/svg-600/rounded/star-fill.svg?raw';
  import tuneIcon from '@material-symbols/svg-600/rounded/tune.svg?raw';
  import undoIcon from '@material-symbols/svg-600/rounded/undo.svg?raw';
  import uploadIcon from '@material-symbols/svg-600/rounded/upload.svg?raw';
  import { onMount } from 'svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { Toggle } from '#lib/components/ui/toggle/index.js';

  const groups = [
    [
      { label: 'Customize page', icon: tuneIcon },
      { label: 'Copy link', icon: linkIcon },
      { label: 'Duplicate', icon: contentCopyIcon },
      { label: 'Move', icon: driveFileMoveIcon },
    ],
    [
      { label: 'Undo', icon: undoIcon },
      { label: 'Version history', icon: historyIcon },
      { label: 'Notifications', icon: notificationsIcon },
    ],
    [
      { label: 'Import', icon: uploadIcon },
      { label: 'Export', icon: downloadIcon },
      { label: 'Delete', icon: deleteIcon },
    ],
  ];

  let open = $state(false);
  let starred = $state(true);

  onMount(() => {
    open = true;
  });
</script>

<Toggle variant="text" size="icon-sm" bind:pressed={starred} aria-label="Favorite">
  <Icon icon={starred ? starFillIcon : starIcon} />
</Toggle>
<Popover.Root bind:open>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button variant="text" size="icon-sm" aria-label="More" {...props}>
        <Icon icon={moreVertIcon} />
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content align="end" class="w-60 p-0">
    <Sidebar.Root collapsible="none" class="w-full bg-transparent">
      <Sidebar.Content class="gap-0">
        {#each groups as group, index (index)}
          {#if index > 0}<Sidebar.Separator class="mx-4" />{/if}
          <Sidebar.Group class="px-2">
            <Sidebar.Menu>
              {#each group as { label, icon } (label)}
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton size="sm">
                    <Icon {icon} />
                    <span>{label}</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
              {/each}
            </Sidebar.Menu>
          </Sidebar.Group>
        {/each}
      </Sidebar.Content>
    </Sidebar.Root>
  </Popover.Content>
</Popover.Root>
