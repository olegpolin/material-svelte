<script lang="ts">
  import archiveIcon from '@material-symbols/svg-600/rounded/archive.svg?raw';
  import arrowBackIcon from '@material-symbols/svg-600/rounded/arrow_back.svg?raw';
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import forwardIcon from '@material-symbols/svg-600/rounded/forward.svg?raw';
  import markEmailUnreadIcon from '@material-symbols/svg-600/rounded/mark_email_unread.svg?raw';
  import replyIcon from '@material-symbols/svg-600/rounded/reply.svg?raw';
  import starFillIcon from '@material-symbols/svg-600/rounded/star-fill.svg?raw';
  import starIcon from '@material-symbols/svg-600/rounded/star.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Toggle } from '#lib/components/ui/toggle/index.js';
  import type { Folder, Mail } from '../data.js';
  import Sender from './sender.svelte';

  let {
    mail = $bindable(),
    onback,
    onmove,
  }: {
    mail: Mail;
    onback: () => void;
    onmove: (folder: Folder) => void;
  } = $props();
</script>

<AppBar.Root>
  <AppBar.Leading class="md:hidden">
    <Button variant="text" size="icon-sm" aria-label="Back" onclick={onback}>
      <Icon icon={arrowBackIcon} class="rtl:-scale-x-100" />
    </Button>
  </AppBar.Leading>
  <AppBar.Actions>
    <Button
      variant="text"
      size="icon-sm"
      aria-label="Mark as unread"
      onclick={() => {
        mail.unread = true;
        onback();
      }}
    >
      <Icon icon={markEmailUnreadIcon} />
    </Button>
    <Button
      variant="text"
      size="icon-sm"
      aria-label="Archive"
      disabled={mail.folder === 'Archive'}
      onclick={() => onmove('Archive')}
    >
      <Icon icon={archiveIcon} />
    </Button>
    <Button
      variant="text"
      size="icon-sm"
      aria-label="Delete"
      disabled={mail.folder === 'Trash'}
      onclick={() => onmove('Trash')}
    >
      <Icon icon={deleteIcon} />
    </Button>
    <Toggle
      variant="tonal"
      size="icon-sm"
      aria-label="Star"
      bind:pressed={() => !!mail.starred, (value) => (mail.starred = value)}
    >
      <Icon icon={mail.starred ? starFillIcon : starIcon} />
    </Toggle>
  </AppBar.Actions>
</AppBar.Root>

<article class="mx-auto flex max-w-3xl flex-col gap-8 px-6 pt-4 pb-8">
  <h1 class="type-headline-lg type-emphasized text-balance lg:type-display-sm lg:type-emphasized">
    {mail.subject}
  </h1>
  <div class="flex items-center gap-4">
    <Sender name={mail.from} shape={mail.shape} color={mail.color} />
    <div class="flex-1">
      <p class="type-title-md">{mail.from}</p>
      <p class="type-body-md text-on-surface-variant">to me</p>
    </div>
    <p class="type-label-lg text-on-surface-variant">{mail.time}</p>
  </div>
  <div class="flex flex-col gap-4 type-body-lg">
    {#each mail.text as paragraph (paragraph)}
      <p>{paragraph}</p>
    {/each}
  </div>
  {#if mail.files}
    <div class="grid grid-cols-2 gap-1 overflow-hidden rounded-3xl">
      {#each mail.files as { name, shape, color } (name)}
        <figure
          class={[
            'relative grid h-44 place-items-center rounded-sm first:nth-last-3:row-span-2 first:nth-last-3:h-auto',
            color,
          ]}
        >
          <div class="aspect-square h-1/2 bg-current" style:clip-path={shape}></div>
          <figcaption class="absolute start-4 bottom-3 type-label-lg">{name}</figcaption>
        </figure>
      {/each}
    </div>
  {/if}
  <ButtonGroup.Root variant="connected">
    <Button size="md"><Icon icon={replyIcon} />Reply</Button>
    <Button variant="tonal" size="md"><Icon icon={forwardIcon} />Forward</Button>
  </ButtonGroup.Root>
</article>
