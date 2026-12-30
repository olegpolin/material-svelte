---
title: Alert Dialog
description: A modal dialog that interrupts the user with important content and expects a response.
doc: https://bits-ui.com/docs/components/alert-dialog
api: https://bits-ui.com/docs/components/alert-dialog#api-reference
material: https://m3.material.io/components/dialogs/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';

  let open = $state(false);
</script>

<AlertDialog.Root bind:open>
  <AlertDialog.Trigger class={buttonVariants({ variant: 'tonal' })}>
    Discard draft
  </AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Discard draft?</AlertDialog.Title>
      <AlertDialog.Description>You will lose the changes you made today.</AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action onclick={() => (open = false)}>Discard</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

Unlike a [Dialog](/docs/components/dialog), it doesn't close when people click outside.

## Installation

<InstallCommand name="alert-dialog" />

## Usage

```svelte
<script lang="ts">
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';

  let open = $state(false);
</script>

<AlertDialog.Root bind:open>
  <AlertDialog.Trigger>Open</AlertDialog.Trigger>
  <AlertDialog.Content>
    <AlertDialog.Header>
      <AlertDialog.Title>Are you sure?</AlertDialog.Title>
      <AlertDialog.Description>You can't undo this action.</AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action onclick={() => (open = false)}>Continue</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

`AlertDialog.Action` does not close the dialog, so that you can wait until the action is done. Bind `open` and set it to `false`.

The dialog is as wide as its content, from 280px to 560px.

## Media

Use `AlertDialog.Media` to show an icon above the title.

```svelte run
<script lang="ts">
  import restartIcon from '@material-symbols/svg-600/rounded/restart_alt.svg?raw';
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  let open = $state(false);
</script>

<AlertDialog.Root bind:open>
  <AlertDialog.Trigger class={buttonVariants({ variant: 'tonal' })}>
    Reset settings
  </AlertDialog.Trigger>
  <AlertDialog.Content size="sm">
    <AlertDialog.Header>
      <AlertDialog.Media><Icon icon={restartIcon} /></AlertDialog.Media>
      <AlertDialog.Title>Reset settings?</AlertDialog.Title>
      <AlertDialog.Description>
        This will reset your app preferences to their default values. Your files stay as they are.
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action onclick={() => (open = false)}>Reset</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```

## Destructive

`AlertDialog.Action` and `AlertDialog.Cancel` accept the `variant` and `size` of a [Button](/docs/components/button). Use `error` for an action that deletes something.

```svelte run
<script lang="ts">
  import deleteIcon from '@material-symbols/svg-600/rounded/delete.svg?raw';
  import * as AlertDialog from '#lib/components/ui/alert-dialog/index.js';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  let open = $state(false);
</script>

<AlertDialog.Root bind:open>
  <AlertDialog.Trigger class={buttonVariants({ variant: 'error' })}>
    <Icon icon={deleteIcon} /> Delete album
  </AlertDialog.Trigger>
  <AlertDialog.Content class="sm:max-w-90">
    <AlertDialog.Header>
      <AlertDialog.Title>Delete this album?</AlertDialog.Title>
      <AlertDialog.Description>
        The 214 photos in it stay in your library. You can't undo this.
      </AlertDialog.Description>
    </AlertDialog.Header>
    <AlertDialog.Footer>
      <AlertDialog.Cancel>Cancel</AlertDialog.Cancel>
      <AlertDialog.Action variant="error" onclick={() => (open = false)}>Delete</AlertDialog.Action>
    </AlertDialog.Footer>
  </AlertDialog.Content>
</AlertDialog.Root>
```
