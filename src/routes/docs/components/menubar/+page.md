---
title: Menubar
description: A visually persistent menu common in desktop applications that provides quick access to a consistent set of commands.
doc: https://bits-ui.com/docs/components/menubar
api: https://bits-ui.com/docs/components/menubar#api-reference
material: https://m3.material.io/components/menus/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Menubar from '#lib/components/ui/menubar/index.js';

  let bookmarks = $state(false);
  let fullUrls = $state(true);
  let profile = $state('benoit');
</script>

<Menubar.Root>
  <Menubar.Menu>
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content class="w-56">
      <Menubar.Group>
        <Menubar.Item>
          New tab
          <Menubar.Shortcut>⌘T</Menubar.Shortcut>
        </Menubar.Item>
        <Menubar.Item>
          New window
          <Menubar.Shortcut>⌘N</Menubar.Shortcut>
        </Menubar.Item>
        <Menubar.Item disabled>New incognito window</Menubar.Item>
      </Menubar.Group>
      <Menubar.Group>
        <Menubar.Sub>
          <Menubar.SubTrigger>Share</Menubar.SubTrigger>
          <Menubar.SubContent>
            <Menubar.Item>Email link</Menubar.Item>
            <Menubar.Item>Messages</Menubar.Item>
            <Menubar.Item>Notes</Menubar.Item>
          </Menubar.SubContent>
        </Menubar.Sub>
        <Menubar.Item>
          Print
          <Menubar.Shortcut>⌘P</Menubar.Shortcut>
        </Menubar.Item>
      </Menubar.Group>
    </Menubar.Content>
  </Menubar.Menu>
  <Menubar.Menu>
    <Menubar.Trigger>Edit</Menubar.Trigger>
    <Menubar.Content class="w-48">
      <Menubar.Group>
        <Menubar.Item>
          Undo
          <Menubar.Shortcut>⌘Z</Menubar.Shortcut>
        </Menubar.Item>
        <Menubar.Item>
          Redo
          <Menubar.Shortcut>⇧⌘Z</Menubar.Shortcut>
        </Menubar.Item>
      </Menubar.Group>
      <Menubar.Group>
        <Menubar.Item>Cut</Menubar.Item>
        <Menubar.Item>Copy</Menubar.Item>
        <Menubar.Item>Paste</Menubar.Item>
      </Menubar.Group>
    </Menubar.Content>
  </Menubar.Menu>
  <Menubar.Menu>
    <Menubar.Trigger>View</Menubar.Trigger>
    <Menubar.Content class="w-52">
      <Menubar.Group>
        <Menubar.CheckboxItem bind:checked={bookmarks}>Bookmarks bar</Menubar.CheckboxItem>
        <Menubar.CheckboxItem bind:checked={fullUrls}>Full URLs</Menubar.CheckboxItem>
      </Menubar.Group>
      <Menubar.Group>
        <Menubar.Item>
          Reload
          <Menubar.Shortcut>⌘R</Menubar.Shortcut>
        </Menubar.Item>
        <Menubar.Item disabled>
          Force reload
          <Menubar.Shortcut>⇧⌘R</Menubar.Shortcut>
        </Menubar.Item>
      </Menubar.Group>
    </Menubar.Content>
  </Menubar.Menu>
  <Menubar.Menu>
    <Menubar.Trigger>Profiles</Menubar.Trigger>
    <Menubar.Content class="w-48">
      <Menubar.RadioGroup bind:value={profile}>
        <Menubar.RadioItem value="andy">Andy</Menubar.RadioItem>
        <Menubar.RadioItem value="benoit">Benoit</Menubar.RadioItem>
        <Menubar.RadioItem value="luis">Luis</Menubar.RadioItem>
      </Menubar.RadioGroup>
      <Menubar.Group>
        <Menubar.Item>Edit profile</Menubar.Item>
        <Menubar.Item>Add profile</Menubar.Item>
      </Menubar.Group>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```

## Installation

<InstallCommand name="menubar" />

## Usage

```svelte
<script lang="ts">
  import * as Menubar from '#lib/components/ui/menubar/index.js';
</script>

<Menubar.Root>
  <Menubar.Menu>
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content>
      <Menubar.Item>
        New tab
        <Menubar.Shortcut>⌘T</Menubar.Shortcut>
      </Menubar.Item>
      <Menubar.Item>New window</Menubar.Item>
      <Menubar.Separator />
      <Menubar.Item>Print</Menubar.Item>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```

The menus have the same parts, groups and variants as the [dropdown menu](/docs/components/dropdown-menu).

## Icons

Place an [icon](/docs/components/icon) before the label of an item.

```svelte run
<script lang="ts">
  import folderIcon from '@material-symbols/svg-600/rounded/folder.svg?raw';
  import helpIcon from '@material-symbols/svg-600/rounded/help.svg?raw';
  import noteAddIcon from '@material-symbols/svg-600/rounded/note_add.svg?raw';
  import saveIcon from '@material-symbols/svg-600/rounded/save.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Menubar from '#lib/components/ui/menubar/index.js';
</script>

<Menubar.Root>
  <Menubar.Menu>
    <Menubar.Trigger>File</Menubar.Trigger>
    <Menubar.Content class="w-48">
      <Menubar.Group>
        <Menubar.Item>
          <Icon icon={noteAddIcon} />
          New file
          <Menubar.Shortcut>⌘N</Menubar.Shortcut>
        </Menubar.Item>
        <Menubar.Item>
          <Icon icon={folderIcon} />
          Open folder
        </Menubar.Item>
        <Menubar.Item>
          <Icon icon={saveIcon} />
          Save
          <Menubar.Shortcut>⌘S</Menubar.Shortcut>
        </Menubar.Item>
      </Menubar.Group>
    </Menubar.Content>
  </Menubar.Menu>
  <Menubar.Menu>
    <Menubar.Trigger>More</Menubar.Trigger>
    <Menubar.Content class="w-40">
      <Menubar.Group>
        <Menubar.Item>
          <Icon icon={settingsIcon} />
          Settings
        </Menubar.Item>
        <Menubar.Item>
          <Icon icon={helpIcon} />
          Help
        </Menubar.Item>
      </Menubar.Group>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```

## Variant

Use `variant="vibrant"` on `Menubar.Content` for more emphasis.

```svelte run
<script lang="ts">
  import * as Menubar from '#lib/components/ui/menubar/index.js';

  let bold = $state(true);
  let italic = $state(false);
</script>

<Menubar.Root>
  <Menubar.Menu>
    <Menubar.Trigger>Format</Menubar.Trigger>
    <Menubar.Content variant="vibrant" class="w-40">
      <Menubar.Group>
        <Menubar.CheckboxItem bind:checked={bold}>Bold</Menubar.CheckboxItem>
        <Menubar.CheckboxItem bind:checked={italic}>Italic</Menubar.CheckboxItem>
      </Menubar.Group>
    </Menubar.Content>
  </Menubar.Menu>
  <Menubar.Menu>
    <Menubar.Trigger>Insert</Menubar.Trigger>
    <Menubar.Content variant="vibrant" class="w-40">
      <Menubar.Group>
        <Menubar.Item>Image</Menubar.Item>
        <Menubar.Item>Table</Menubar.Item>
      </Menubar.Group>
    </Menubar.Content>
  </Menubar.Menu>
</Menubar.Root>
```
