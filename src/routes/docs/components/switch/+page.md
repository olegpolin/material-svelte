---
title: Switch
description: A control that allows the user to toggle between checked and not checked.
doc: https://bits-ui.com/docs/components/switch
api: https://bits-ui.com/docs/components/switch#api-reference
material: https://m3.material.io/components/switch/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<div class="flex items-center gap-4">
  <Switch id="airplane" checked />
  <Label for="airplane">Airplane mode</Label>
</div>
```

## Installation

<InstallCommand name="switch" />

## Usage

```svelte
<script lang="ts">
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<Switch />
```

## Icons

Set `icons` to show the state in the handle.

```svelte run
<script lang="ts">
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<div class="flex items-center gap-4">
  <Switch icons checked aria-label="Wi-Fi" />
  <Switch icons aria-label="Bluetooth" />
</div>
```

## Description

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<Field.Field orientation="horizontal" class="max-w-sm">
  <Field.Content>
    <Field.Label for="focus-mode">Share across devices</Field.Label>
    <Field.Description>
      Focus is turned off on your other devices when it ends here.
    </Field.Description>
  </Field.Content>
  <Switch id="focus-mode" />
</Field.Field>
```

## Choice card

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<Field.Group class="max-w-sm gap-2">
  <Field.Label for="share-switch">
    <Field.Field role="presentation" orientation="horizontal">
      <Field.Content>
        <Field.Title>Share across devices</Field.Title>
        <Field.Description>Applies to all devices you are signed in to.</Field.Description>
      </Field.Content>
      <Switch id="share-switch" checked />
    </Field.Field>
  </Field.Label>
  <Field.Label for="notify-switch">
    <Field.Field role="presentation" orientation="horizontal">
      <Field.Content>
        <Field.Title>Notifications</Field.Title>
        <Field.Description>Get a message when the focus mode ends.</Field.Description>
      </Field.Content>
      <Switch id="notify-switch" />
    </Field.Field>
  </Field.Label>
</Field.Group>
```

## Disabled

```svelte run
<script lang="ts">
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<div class="flex items-center gap-4">
  <Switch disabled aria-label="Off" />
  <Switch checked disabled aria-label="On" />
  <Switch icons disabled aria-label="Off with icon" />
  <Switch icons checked disabled aria-label="On with icon" />
</div>
```

## Invalid

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<Field.Field orientation="horizontal" class="max-w-sm" data-invalid>
  <Field.Content>
    <Field.Label for="switch-terms">Accept terms and conditions</Field.Label>
    <Field.Error>Accept the terms to continue.</Field.Error>
  </Field.Content>
  <Switch id="switch-terms" aria-invalid />
</Field.Field>
```
