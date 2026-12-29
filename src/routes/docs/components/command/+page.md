---
title: Command
description: Command menu for search and quick actions.
doc: https://bits-ui.com/docs/components/command
api: https://bits-ui.com/docs/components/command#api-reference
material: https://m3.material.io/components/search/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import calculateIcon from '@material-symbols/svg-600/rounded/calculate.svg?raw';
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_month.svg?raw';
  import creditCardIcon from '@material-symbols/svg-600/rounded/credit_card.svg?raw';
  import moodIcon from '@material-symbols/svg-600/rounded/mood.svg?raw';
  import personIcon from '@material-symbols/svg-600/rounded/person.svg?raw';
  import settingsIcon from '@material-symbols/svg-600/rounded/settings.svg?raw';
  import * as Command from '#lib/components/ui/command/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Command.Root class="max-w-md">
  <Command.Input placeholder="Type a command or search" />
  <Command.List>
    <Command.Empty>No results found.</Command.Empty>
    <Command.Group heading="Suggestions">
      <Command.Item>
        <Icon icon={calendarIcon} />
        Calendar
      </Command.Item>
      <Command.Item>
        <Icon icon={moodIcon} />
        Search emoji
      </Command.Item>
      <Command.Item disabled>
        <Icon icon={calculateIcon} />
        Calculator
      </Command.Item>
    </Command.Group>
    <Command.Separator />
    <Command.Group heading="Settings">
      <Command.Item>
        <Icon icon={personIcon} />
        Profile
        <Command.Shortcut>⌘P</Command.Shortcut>
      </Command.Item>
      <Command.Item>
        <Icon icon={creditCardIcon} />
        Billing
        <Command.Shortcut>⌘B</Command.Shortcut>
      </Command.Item>
      <Command.Item>
        <Icon icon={settingsIcon} />
        Settings
        <Command.Shortcut>⌘S</Command.Shortcut>
      </Command.Item>
    </Command.Group>
  </Command.List>
</Command.Root>
```

## Installation

<InstallCommand name="command" />

## Usage

```svelte
<script lang="ts">
  import * as Command from '#lib/components/ui/command/index.js';
</script>

<Command.Root>
  <Command.Input placeholder="Type a command or search" />
  <Command.List>
    <Command.Empty>No results found.</Command.Empty>
    <Command.Group heading="Suggestions">
      <Command.Item>Calendar</Command.Item>
      <Command.Item>Search emoji</Command.Item>
    </Command.Group>
  </Command.List>
</Command.Root>
```

## Dialog

Use `Command.Dialog` to show the command menu in a dialog. This one also opens with `Ctrl+J`.

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Command from '#lib/components/ui/command/index.js';

  let open = $state(false);

  function onkeydown(e: KeyboardEvent) {
    if (e.key === 'j' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      open = !open;
    }
  }
</script>

<svelte:document {onkeydown} />

<Button variant="outlined" onclick={() => (open = true)}>Open menu</Button>

<Command.Dialog bind:open>
  <Command.Input placeholder="Type a command or search" />
  <Command.List>
    <Command.Empty>No results found.</Command.Empty>
    <Command.Group heading="Suggestions">
      <Command.Item value="Calendar">
        <div>
          Calendar
          <p>See your day at a glance</p>
        </div>
      </Command.Item>
      <Command.Item value="Search emoji">
        <div>
          Search emoji
          <p>Find and copy an emoji</p>
        </div>
      </Command.Item>
    </Command.Group>
  </Command.List>
</Command.Dialog>
```

## Supporting text

Add a `p` element for text below the label.

```svelte
<Command.Item value="Trip to Lisbon">
  <Icon icon={historyIcon} />
  <div>
    Trip to Lisbon
    <p>Album, 128 photos</p>
  </div>
</Command.Item>
```
