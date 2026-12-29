<script lang="ts">
  import archiveFillIcon from '@material-symbols/svg-600/rounded/archive-fill.svg?raw';
  import archiveIcon from '@material-symbols/svg-600/rounded/archive.svg?raw';
  import deleteFillIcon from '@material-symbols/svg-600/rounded/delete-fill.svg?raw';
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import inboxFillIcon from '@material-symbols/svg-600/rounded/inbox-fill.svg?raw';
  import inboxIcon from '@material-symbols/svg-600/rounded/inbox.svg?raw';
  import starFillIcon from '@material-symbols/svg-600/rounded/star-fill.svg?raw';
  import starIcon from '@material-symbols/svg-600/rounded/star.svg?raw';
  import * as NavigationBar from '#lib/components/ui/navigation-bar/index.js';
  import * as NavigationRail from '#lib/components/ui/navigation-rail/index.js';
  import MailList from './components/mail-list.svelte';
  import MailView from './components/mail-view.svelte';
  import { mails as data, type Mail } from './data.js';

  let mails = $state(data);
  let folder = $state('Inbox');
  let selectedId = $state(data[0].id);
  /** Phones show either the list or the mail. */
  let reading = $state(false);

  const visible = $derived(
    mails.filter((mail) => (folder === 'Starred' ? mail.starred : mail.folder === folder)),
  );
  const selected = $derived(mails.findIndex((mail) => mail.id === selectedId));

  const folders = $derived([
    {
      title: 'Inbox',
      icon: inboxIcon,
      activeIcon: inboxFillIcon,
      badge: mails.filter((mail) => mail.unread && mail.folder === 'Inbox').length,
    },
    { title: 'Starred', icon: starIcon, activeIcon: starFillIcon },
    { title: 'Archive', icon: archiveIcon, activeIcon: archiveFillIcon },
    { title: 'Trash', icon: deleteIcon, activeIcon: deleteFillIcon },
  ]);

  function open(mail: Mail) {
    selectedId = mail.id;
    mail.unread = false;
    reading = true;
  }

  function openFolder(title: string) {
    folder = title;
    selectedId = visible[0]?.id;
  }
</script>

<div class="flex h-svh flex-col overflow-hidden bg-surface-container text-on-surface md:flex-row">
  <NavigationRail.Root class="bg-transparent max-md:hidden">
    <NavigationRail.Content>
      {#each folders as { title, ...item } (title)}
        <NavigationRail.Item
          {...item}
          isActive={folder === title}
          onclick={() => openFolder(title)}
        >
          {title}
        </NavigationRail.Item>
      {/each}
    </NavigationRail.Content>
  </NavigationRail.Root>

  <main class="flex min-h-0 min-w-0 flex-1">
    <section
      aria-label={folder}
      class={[
        'relative flex min-w-0 flex-1 flex-col md:max-w-2/5 lg:max-w-104',
        reading && 'max-md:hidden',
      ]}
    >
      <MailList mails={visible} selected={mails[selected]} onselect={open} />
    </section>

    <div
      class={[
        'min-w-0 flex-1 overflow-y-auto bg-surface transition-[translate,opacity] spring md:m-2 md:rounded-3xl max-md:starting:translate-x-1/4 max-md:starting:opacity-0',
        !reading && 'max-md:hidden',
      ]}
    >
      {#if mails[selected]}
        <MailView
          bind:mail={mails[selected]}
          onback={() => (reading = false)}
          onmove={(folder) => {
            const index = visible.indexOf(mails[selected]);
            const next = visible[index + 1] ?? visible[index - 1];
            mails[selected].folder = folder;
            selectedId = next?.id;
            reading = false;
          }}
        />
      {/if}
    </div>
  </main>

  {#if !reading}
    <NavigationBar.Root class="md:hidden">
      {#each folders as { title, ...item } (title)}
        <NavigationBar.Item {...item} isActive={folder === title} onclick={() => openFolder(title)}>
          {title}
        </NavigationBar.Item>
      {/each}
    </NavigationBar.Root>
  {/if}
</div>
