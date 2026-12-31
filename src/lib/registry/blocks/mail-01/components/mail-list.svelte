<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import attachFileIcon from '@material-symbols/svg-600/rounded/attach_file.svg?raw';
  import calendarMonthIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import imageIcon from '@material-symbols/svg-600/rounded/image.svg?raw';
  import starFillIcon from '@material-symbols/svg-600/rounded/star-fill.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Chip } from '#lib/components/ui/chip/index.js';
  import * as FabMenu from '#lib/components/ui/fab-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import type { Mail } from '../data.js';
  import Sender from './sender.svelte';

  let {
    mails,
    selected,
    onselect,
  }: {
    mails: Mail[];
    selected?: Mail;
    onselect: (mail: Mail) => void;
  } = $props();

  let search = $state('');
  let unread = $state(false);
  let files = $state(false);

  const results = $derived(
    mails.filter(
      (mail) =>
        (!unread || mail.unread) &&
        (!files || mail.files) &&
        `${mail.from} ${mail.subject}`.toLowerCase().includes(search.trim().toLowerCase()),
    ),
  );
</script>

<div class="min-h-0 flex-1 overflow-y-auto pb-24">
  <AppBar.Root class="bg-surface-container pt-2">
    <AppBar.Search
      bind:value={search}
      placeholder="Search mail"
      class="bg-surface-container-highest"
    >
      <Avatar.Root><Avatar.Fallback>A</Avatar.Fallback></Avatar.Root>
    </AppBar.Search>
  </AppBar.Root>
  <div class="flex gap-2 px-4 pt-4 pb-3">
    <Chip variant="filter" bind:selected={unread}>Unread</Chip>
    <Chip variant="filter" bind:selected={files}>With files</Chip>
  </div>
  <Item.Group class="px-2">
    {#each results as mail (mail.id)}
      <Item.Root
        variant="segmented"
        selected={mail === selected}
        onclick={() => onselect(mail)}
        class="flex-nowrap bg-surface max-md:data-selected:bg-surface max-md:data-selected:text-on-surface max-md:data-selected:[--item-corner:initial]"
      >
        <Item.Media><Sender name={mail.from} shape={mail.shape} color={mail.color} /></Item.Media>
        <Item.Content>
          <Item.Title class={[mail.unread && 'type-emphasized']}>
            <span class="truncate">{mail.from}</span>
          </Item.Title>
          <Item.Description
            class={['block truncate', mail.unread && 'type-emphasized text-on-surface']}
          >
            {mail.subject}
          </Item.Description>
        </Item.Content>
        <Item.Actions class="flex-col items-end gap-1 self-start pt-1">
          {mail.time}
          {#if mail.starred}
            <Icon icon={starFillIcon} class="text-tertiary" />
          {:else if mail.files}
            <Icon icon={attachFileIcon} />
          {/if}
        </Item.Actions>
      </Item.Root>
    {:else}
      <p class="py-16 text-center type-body-lg text-on-surface-variant">Nothing here</p>
    {/each}
  </Item.Group>
</div>

<div class="absolute end-4 bottom-4">
  <FabMenu.Root>
    <FabMenu.Trigger aria-label="Create"><Icon icon={addIcon} /></FabMenu.Trigger>
    <FabMenu.Content>
      <FabMenu.Item><Icon icon={imageIcon} />Photo</FabMenu.Item>
      <FabMenu.Item><Icon icon={calendarMonthIcon} />Event</FabMenu.Item>
      <FabMenu.Item><Icon icon={editIcon} />Message</FabMenu.Item>
    </FabMenu.Content>
  </FabMenu.Root>
</div>
