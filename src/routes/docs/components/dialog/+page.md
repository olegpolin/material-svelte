---
title: Dialog
description: A window overlaid on either the primary window or another dialog window, rendering the content underneath inert.
doc: https://bits-ui.com/docs/components/dialog
api: https://bits-ui.com/docs/components/dialog#api-reference
material: https://m3.material.io/components/dialogs/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'tonal' })}>Edit profile</Dialog.Trigger>
  <Dialog.Content class="max-w-100">
    <Dialog.Header>
      <Dialog.Title>Edit profile</Dialog.Title>
      <Dialog.Description>Other people can see these details.</Dialog.Description>
    </Dialog.Header>
    <div class="flex flex-col gap-4">
      <Input label="Name" value="Pedro Duarte" />
      <Input label="Username" value="@peduarte" />
    </div>
    <Dialog.Footer>
      <Dialog.Close class={buttonVariants({ variant: 'text' })}>Cancel</Dialog.Close>
      <Button variant="text">Save</Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

To ask people to confirm something, use an [Alert Dialog](/docs/components/alert-dialog).

## Installation

<InstallCommand name="dialog" />

## Usage

```svelte
<script lang="ts">
  import * as Dialog from '#lib/components/ui/dialog/index.js';
</script>

<Dialog.Root>
  <Dialog.Trigger>Open</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>Are you sure?</Dialog.Title>
      <Dialog.Description>You can't undo this action.</Dialog.Description>
    </Dialog.Header>
  </Dialog.Content>
</Dialog.Root>
```

A dialog is up to 560px wide. Use a `max-w-*` class to make it smaller.

## Icon

Put an [icon](/docs/components/icon) before the title to center both.

```svelte run
<script lang="ts">
  import languageIcon from '@material-symbols/svg-600/rounded/language.svg?raw';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';

  const languages = ['English', 'Português', 'Українська'];
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'tonal' })}>Change language</Dialog.Trigger>
  <Dialog.Content class="max-w-80">
    <Dialog.Header>
      <Icon icon={languageIcon} />
      <Dialog.Title>Language</Dialog.Title>
    </Dialog.Header>
    <RadioGroup.Root value="English">
      {#each languages as language (language)}
        <div class="flex items-center gap-4">
          <RadioGroup.Item value={language} id={language} />
          <Label for={language}>{language}</Label>
        </div>
      {/each}
    </RadioGroup.Root>
    <Dialog.Footer>
      <Dialog.Close class={buttonVariants({ variant: 'text' })}>Cancel</Dialog.Close>
      <Dialog.Close class={buttonVariants({ variant: 'text' })}>Apply</Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

## Scrollable content

A dialog scrolls when it is taller than the screen. To keep the title and the actions in view, scroll only the content and add dividers.

```svelte run
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';

  const labels = [
    'Family',
    'Finance',
    'Garden',
    'Health',
    'House',
    'Music',
    'Recipes',
    'Reading list',
    'School',
    'Travel',
    'Volunteering',
    'Work',
  ];
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'tonal' })}>Add labels</Dialog.Trigger>
  <Dialog.Content class="max-w-90">
    <Dialog.Header>
      <Dialog.Title>Add labels</Dialog.Title>
    </Dialog.Header>
    <div class="-mx-6 max-h-80 overflow-y-auto border-y px-6 py-2">
      {#each labels as label (label)}
        <label class="flex h-12 items-center gap-4 type-body-lg">
          <Checkbox />
          {label}
        </label>
      {/each}
    </div>
    <Dialog.Footer>
      <Dialog.Close class={buttonVariants({ variant: 'text' })}>Cancel</Dialog.Close>
      <Dialog.Close class={buttonVariants({ variant: 'text' })}>Add</Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

## Full-screen

Use `variant="full-screen"` for tasks with several steps or fields. The dialog fills small screens, and is a basic dialog on larger ones. Make the window narrower to see the change.

```svelte run
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'tonal' })}>New event</Dialog.Trigger>
  <Dialog.Content variant="full-screen">
    <Dialog.Header>
      <Dialog.Title>New event</Dialog.Title>
    </Dialog.Header>
    <div class="flex flex-col gap-4">
      <Input label="Event name" />
      <div class="grid grid-cols-2 gap-4">
        <Input label="From" type="time" value="10:00" />
        <Input label="To" type="time" value="11:00" />
      </div>
      <Input label="Location" />
      <Textarea label="Description" />
    </div>
    <Dialog.Footer>
      <Dialog.Close class={buttonVariants()}>Save</Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

## Close button

Material dialogs close with their actions, so there is no close button by default. Use `showCloseButton` to add one in the corner.

```svelte run
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'tonal' })}>About shared links</Dialog.Trigger>
  <Dialog.Content class="max-w-100" showCloseButton>
    <Dialog.Header>
      <Dialog.Title>Shared links</Dialog.Title>
      <Dialog.Description>
        Anyone who has the link can view this album. You can turn off the link at any time.
      </Dialog.Description>
    </Dialog.Header>
  </Dialog.Content>
</Dialog.Root>
```

## Nested

A dialog can open another dialog. Escape closes only the one on top.

```svelte run
<script lang="ts">
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'tonal' })}>Open settings</Dialog.Trigger>
  <Dialog.Content class="max-w-100">
    <Dialog.Header>
      <Dialog.Title>Backup</Dialog.Title>
      <Dialog.Description>Your photos are backed up over Wi-Fi only.</Dialog.Description>
    </Dialog.Header>
    <Dialog.Footer>
      <Dialog.Root>
        <Dialog.Trigger class={buttonVariants({ variant: 'text' })}>Use mobile data</Dialog.Trigger>
        <Dialog.Content class="max-w-80">
          <Dialog.Header>
            <Dialog.Title>Use mobile data?</Dialog.Title>
            <Dialog.Description>Your provider may charge for this.</Dialog.Description>
          </Dialog.Header>
          <Dialog.Footer showCloseButton />
        </Dialog.Content>
      </Dialog.Root>
      <Dialog.Close class={buttonVariants({ variant: 'text' })}>Done</Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```
