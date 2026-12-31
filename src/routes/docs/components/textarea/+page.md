---
title: Textarea
description: Displays a form textarea or a component that looks like a textarea.
material: https://m3.material.io/components/text-fields/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<Textarea label="Message" class="max-w-xs" />
```

## Installation

<InstallCommand name="textarea" />

## Usage

```svelte
<script lang="ts">
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<Textarea label="Message" />
```

## Variant

The field grows with its content. Set `rows` or a `max-h-*` class to limit it.

```svelte run
<script lang="ts">
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<div class="grid w-full max-w-lg gap-5 sm:grid-cols-2">
  <Textarea label="Filled" value="The field grows when the text needs more than one line." />
  <Textarea
    variant="outlined"
    label="Outlined"
    value="The field grows when the text needs more than one line."
  />
</div>
```

## Field

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<Field.Field class="max-w-xs">
  <Field.Label for="textarea-message">Message</Field.Label>
  <Textarea
    id="textarea-message"
    placeholder="Type your message"
    class="min-h-32"
    aria-describedby="message-help"
  />
  <Field.Description id="message-help">Enter your message below.</Field.Description>
</Field.Field>
```

## Disabled

```svelte run
<script lang="ts">
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<Textarea label="Message" value="This can't be changed." class="max-w-xs" disabled />
```

## Invalid

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<Field.Field class="max-w-xs" data-invalid>
  <Textarea label="Message" aria-invalid aria-describedby="message-error" />
  <Field.Error id="message-error">Enter a message.</Field.Error>
</Field.Field>
```

## Button

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<div class="flex w-full max-w-xs flex-col items-end gap-4">
  <Textarea label="Message" />
  <Button>Send message</Button>
</div>
```
