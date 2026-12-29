---
title: Label
description: Renders an accessible label associated with controls.
doc: https://bits-ui.com/docs/components/label
api: https://bits-ui.com/docs/components/label#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<div class="flex items-center gap-4">
  <Checkbox id="label-terms" />
  <Label for="label-terms">Accept terms and conditions</Label>
</div>
```

## Installation

<InstallCommand name="label" />

## Usage

```svelte
<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
</script>

<Label for="email">Your email address</Label>
```

## Label in Field

For form fields, use [Field](/docs/components/field), which includes `Field.Label`, `Field.Description` and `Field.Error`. Text fields can also show their label inside the field with the `label` prop.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Field class="max-w-xs">
  <Field.Label for="work-email">Work email</Field.Label>
  <Input id="work-email" type="email" placeholder="name@example.com" />
  <Field.Description>We use this email for notifications.</Field.Description>
</Field.Field>
```
