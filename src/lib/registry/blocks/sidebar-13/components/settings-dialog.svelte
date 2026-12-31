<script lang="ts">
  import accessibilityNewIcon from '@material-symbols/svg-600/rounded/accessibility_new.svg?raw';
  import chatIcon from '@material-symbols/svg-600/rounded/chat.svg?raw';
  import homeIcon from '@material-symbols/svg-600/rounded/home.svg?raw';
  import languageIcon from '@material-symbols/svg-600/rounded/language.svg?raw';
  import lockIcon from '@material-symbols/svg-600/rounded/lock.svg?raw';
  import notificationsIcon from '@material-symbols/svg-600/rounded/notifications.svg?raw';
  import paletteIcon from '@material-symbols/svg-600/rounded/palette.svg?raw';
  import videocamIcon from '@material-symbols/svg-600/rounded/videocam.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';

  const sections = [
    { name: 'Notifications', icon: notificationsIcon },
    { name: 'Home', icon: homeIcon },
    { name: 'Appearance', icon: paletteIcon },
    { name: 'Messages', icon: chatIcon },
    { name: 'Language', icon: languageIcon },
    { name: 'Accessibility', icon: accessibilityNewIcon },
    { name: 'Audio and video', icon: videocamIcon },
    { name: 'Privacy', icon: lockIcon },
  ];

  const settings = [
    { title: 'Read receipts', description: 'Show when you have read a message', checked: true },
    { title: 'Typing indicator', description: 'Show when you are typing', checked: true },
    { title: 'Link previews', description: 'Load a picture and a title for links', checked: false },
    { title: 'Autoplay videos', description: 'Only on Wi-Fi', checked: false },
    { title: 'Large emoji', description: 'For messages that are only emoji', checked: true },
  ];

  let open = $state(true);
  let active = $state('Messages');
</script>

<Dialog.Root bind:open>
  <Dialog.Trigger>
    {#snippet child({ props })}
      <Button size="md" {...props}>Open settings</Button>
    {/snippet}
  </Dialog.Trigger>
  <Dialog.Content class="max-w-4xl overflow-hidden p-0">
    <Dialog.Title class="sr-only">Settings</Dialog.Title>
    <Dialog.Description class="sr-only">Change how the app works.</Dialog.Description>
    <Sidebar.Provider class="h-140 min-h-0">
      <Sidebar.Root collapsible="none" class="bg-transparent max-md:hidden">
        <Sidebar.Content>
          <Sidebar.Group>
            <Sidebar.GroupLabel>Settings</Sidebar.GroupLabel>
            <Sidebar.Menu>
              {#each sections as { name, icon } (name)}
                <Sidebar.MenuItem>
                  <Sidebar.MenuButton isActive={active === name} onclick={() => (active = name)}>
                    <Icon {icon} />
                    <span>{name}</span>
                  </Sidebar.MenuButton>
                </Sidebar.MenuItem>
              {/each}
            </Sidebar.Menu>
          </Sidebar.Group>
        </Sidebar.Content>
      </Sidebar.Root>
      <div class="m-2 flex min-w-0 flex-1 flex-col gap-6 overflow-y-auto rounded-xl bg-surface p-6">
        <h2 class="type-headline-sm type-emphasized">{active}</h2>
        <Item.Group>
          {#each settings as { title, description, checked } (title)}
            <Item.Root variant="segmented">
              {#snippet child({ props })}
                <label {...props}>
                  <Item.Content>
                    <Item.Title>{title}</Item.Title>
                    <Item.Description>{description}</Item.Description>
                  </Item.Content>
                  <Item.Actions><Switch {checked} icons /></Item.Actions>
                </label>
              {/snippet}
            </Item.Root>
          {/each}
        </Item.Group>
      </div>
    </Sidebar.Provider>
  </Dialog.Content>
</Dialog.Root>
