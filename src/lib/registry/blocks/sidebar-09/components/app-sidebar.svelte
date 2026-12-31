<script lang="ts">
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import deleteFillIcon from '@material-symbols/svg-600/rounded/delete-fill.svg?raw';
  import draftIcon from '@material-symbols/svg-600/rounded/draft.svg?raw';
  import draftFillIcon from '@material-symbols/svg-600/rounded/draft-fill.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import sendIcon from '@material-symbols/svg-600/rounded/send.svg?raw';
  import sendFillIcon from '@material-symbols/svg-600/rounded/send-fill.svg?raw';
  import type { ComponentProps } from 'svelte';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import * as NavigationRail from '#lib/components/ui/navigation-rail/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { mails } from '../data.js';

  let {
    ref = $bindable(null),
    selected = $bindable(0),
    ...restProps
  }: ComponentProps<typeof Sidebar.Root> & {
    /** Index of the open mail. */
    selected?: number;
  } = $props();

  const folders = [
    { title: 'Inbox', icon: inboxIcon, activeIcon: inboxFillIcon, badge: 2 },
    { title: 'Drafts', icon: draftIcon, activeIcon: draftFillIcon },
    { title: 'Sent', icon: sendIcon, activeIcon: sendFillIcon },
    { title: 'Trash', icon: deleteIcon, activeIcon: deleteFillIcon },
  ];

  let folder = $state('Inbox');
</script>

<!-- The rail stays when the sidebar collapses. -->
<Sidebar.Root bind:ref collapsible="icon" {...restProps}>
  <div class="flex min-h-0 flex-1">
    <NavigationRail.Root class="bg-transparent pt-3">
      <NavigationRail.Content>
        {#each folders as { title, ...item } (title)}
          <NavigationRail.Item
            {...item}
            isActive={folder === title}
            onclick={() => (folder = title)}
          >
            {title}
          </NavigationRail.Item>
        {/each}
      </NavigationRail.Content>
    </NavigationRail.Root>
    <div
      class="flex min-w-0 flex-1 flex-col bg-surface-container-low group-data-[collapsible=icon]:invisible"
    >
      <h2 class="flex h-16 shrink-0 items-center px-4 type-title-lg text-on-surface">{folder}</h2>
      <Item.Group class="min-h-0 flex-1 overflow-y-auto px-2 pb-2">
        {#each mails as { from, subject, time, unread }, index (subject)}
          <Item.Root
            selected={index === selected}
            onclick={() => (selected = index)}
            class="flex-nowrap"
          >
            <Item.Media>
              <Avatar.Root><Avatar.Fallback>{from[0]}</Avatar.Fallback></Avatar.Root>
            </Item.Media>
            <Item.Content>
              <Item.Title class={unread ? 'type-emphasized' : undefined}>
                <span class="truncate">{from}</span>
              </Item.Title>
              <Item.Description class="block truncate">{subject}</Item.Description>
            </Item.Content>
            <Item.Actions class="self-start">{time}</Item.Actions>
          </Item.Root>
        {/each}
      </Item.Group>
    </div>
  </div>
</Sidebar.Root>
