---
title: Alert
description: Displays a callout for user attention.
material: https://m3.material.io/components/cards/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import cloudIcon from '@material-symbols/svg-600/rounded/cloud.svg?raw';
  import * as Alert from '#lib/components/ui/alert/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Alert.Root class="max-w-lg">
  <Icon icon={cloudIcon} />
  <Alert.Title>Storage is 90% full</Alert.Title>
  <Alert.Description>Free up space to keep backing up your photos.</Alert.Description>
  <Alert.Action>
    <Button variant="text">Manage</Button>
  </Alert.Action>
</Alert.Root>
```

Material has no alert component, so this one follows the colors and shape of its cards. For short messages that go away, use [Sonner](/docs/components/sonner).

## Installation

<InstallCommand name="alert" />

## Usage

```svelte
<script lang="ts">
  import * as Alert from '#lib/components/ui/alert/index.js';
</script>

<Alert.Root>
  <Alert.Title>Heads up</Alert.Title>
  <Alert.Description>You can add components to your app with the CLI.</Alert.Description>
</Alert.Root>
```

## Variants

Use `filled`, `tonal`, `outlined` or `error`. The default is `filled`.

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import errorIcon from '@material-symbols/svg-600/rounded/error.svg?raw';
  import infoIcon from '@material-symbols/svg-600/rounded/info.svg?raw';
  import lightbulbIcon from '@material-symbols/svg-600/rounded/lightbulb.svg?raw';
  import * as Alert from '#lib/components/ui/alert/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<div class="flex w-full max-w-lg flex-col gap-3">
  <Alert.Root variant="filled">
    <Icon icon={infoIcon} />
    <Alert.Title>Maintenance tonight</Alert.Title>
    <Alert.Description>The service is offline from 02:00 to 03:00.</Alert.Description>
  </Alert.Root>
  <Alert.Root variant="tonal">
    <Icon icon={lightbulbIcon} />
    <Alert.Title>Try voice search</Alert.Title>
    <Alert.Description>Tap the microphone and say what you need.</Alert.Description>
  </Alert.Root>
  <Alert.Root variant="outlined">
    <Icon icon={checkCircleIcon} />
    <Alert.Title>Payment received</Alert.Title>
    <Alert.Description>We sent a receipt to your email address.</Alert.Description>
  </Alert.Root>
  <Alert.Root variant="error">
    <Icon icon={errorIcon} />
    <Alert.Title>Payment failed</Alert.Title>
    <Alert.Description>Check your card details and try again.</Alert.Description>
  </Alert.Root>
</div>
```

## Action

Put buttons in `Alert.Action`. On small screens they move below the text.

```svelte run
<script lang="ts">
  import wifiOffIcon from '@material-symbols/svg-600/rounded/wifi_off.svg?raw';
  import * as Alert from '#lib/components/ui/alert/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Alert.Root variant="tonal" class="max-w-xl">
  <Icon icon={wifiOffIcon} />
  <Alert.Title>You're offline</Alert.Title>
  <Alert.Description>Changes sync when you're back online.</Alert.Description>
  <Alert.Action>
    <Button variant="text">Dismiss</Button>
    <Button>Retry</Button>
  </Alert.Action>
</Alert.Root>
```

## Custom colors

Use other color roles with the `class` prop.

```svelte run
<script lang="ts">
  import celebrationIcon from '@material-symbols/svg-600/rounded/celebration.svg?raw';
  import * as Alert from '#lib/components/ui/alert/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Alert.Root variant="tonal" class="max-w-lg bg-tertiary-container text-on-tertiary-container">
  <Icon icon={celebrationIcon} />
  <Alert.Title>You reached your goal</Alert.Title>
  <Alert.Description>That's seven days in a row.</Alert.Description>
</Alert.Root>
```
