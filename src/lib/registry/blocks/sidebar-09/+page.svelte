<script lang="ts">
  import forwardIcon from '@material-symbols/svg-600/rounded/forward.svg?raw';
  import replyIcon from '@material-symbols/svg-600/rounded/reply.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Avatar from '#lib/components/ui/avatar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import AppSidebar from './components/app-sidebar.svelte';
  import { mails } from './data.js';

  let selected = $state(0);
  const mail = $derived(mails[selected]);
</script>

<Sidebar.Provider style="--sidebar-width: 28rem; --sidebar-width-icon: 6rem">
  <AppSidebar bind:selected />
  <Sidebar.Inset>
    <AppBar.Root>
      <AppBar.Leading><Sidebar.Trigger /></AppBar.Leading>
    </AppBar.Root>
    <article class="mx-auto flex w-full max-w-3xl flex-col gap-8 p-6">
      <h1 class="type-headline-lg type-emphasized text-balance">{mail.subject}</h1>
      <div class="flex items-center gap-4">
        <Avatar.Root><Avatar.Fallback>{mail.from[0]}</Avatar.Fallback></Avatar.Root>
        <div class="flex-1">
          <p class="type-title-md">{mail.from}</p>
          <p class="type-body-md text-on-surface-variant">to me</p>
        </div>
        <p class="type-label-md text-on-surface-variant">{mail.time}</p>
      </div>
      <div class="flex flex-col gap-4 type-body-lg text-on-surface-variant">
        <p>Hi Ana,</p>
        <p>
          I put everything we talked about into one place. Have a look when you find a quiet moment,
          and tell me what is missing.
        </p>
        <p>See you soon,<br />{mail.from.split(' ')[0]}</p>
      </div>
      <div class="flex gap-2">
        <Button size="md"><Icon icon={replyIcon} />Reply</Button>
        <Button variant="tonal" size="md"><Icon icon={forwardIcon} />Forward</Button>
      </div>
    </article>
  </Sidebar.Inset>
</Sidebar.Provider>
