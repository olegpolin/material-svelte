---
title: Native Select
description: A styled native HTML select element with consistent design system integration.
material: https://m3.material.io/components/text-fields/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root label="Status" class="w-full max-w-xs">
  <NativeSelect.Option value=""></NativeSelect.Option>
  <NativeSelect.Option value="todo">To do</NativeSelect.Option>
  <NativeSelect.Option value="in-progress">In progress</NativeSelect.Option>
  <NativeSelect.Option value="done">Done</NativeSelect.Option>
</NativeSelect.Root>
```

## Installation

<InstallCommand name="native-select" />

## Usage

```svelte
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root label="Fruit">
  <NativeSelect.Option value=""></NativeSelect.Option>
  <NativeSelect.Option value="apple">Apple</NativeSelect.Option>
  <NativeSelect.Option value="banana">Banana</NativeSelect.Option>
</NativeSelect.Root>
```

## Label

The `label` rests in the field while the value of the selected option is empty. Without a `label`, use a `Field.Label` or an `aria-label`.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<Field.Field class="max-w-xs">
  <Field.Label for="priority">Priority</Field.Label>
  <NativeSelect.Root id="priority">
    <NativeSelect.Option value="low">Low</NativeSelect.Option>
    <NativeSelect.Option value="high">High</NativeSelect.Option>
  </NativeSelect.Root>
</Field.Field>
```

## Variant

```svelte run
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root variant="outlined" label="Status" value="todo" class="w-full max-w-xs">
  <NativeSelect.Option value=""></NativeSelect.Option>
  <NativeSelect.Option value="todo">To do</NativeSelect.Option>
  <NativeSelect.Option value="in-progress">In progress</NativeSelect.Option>
  <NativeSelect.Option value="done">Done</NativeSelect.Option>
</NativeSelect.Root>
```

## Groups

Use `NativeSelect.OptGroup` to group options.

```svelte run
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root label="Department" class="w-full max-w-xs">
  <NativeSelect.Option value=""></NativeSelect.Option>
  <NativeSelect.OptGroup label="Engineering">
    <NativeSelect.Option value="frontend">Frontend</NativeSelect.Option>
    <NativeSelect.Option value="backend">Backend</NativeSelect.Option>
  </NativeSelect.OptGroup>
  <NativeSelect.OptGroup label="Sales">
    <NativeSelect.Option value="accounts">Accounts</NativeSelect.Option>
    <NativeSelect.Option value="support">Support</NativeSelect.Option>
  </NativeSelect.OptGroup>
</NativeSelect.Root>
```

## Disabled

```svelte run
<script lang="ts">
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<NativeSelect.Root label="Status" value="todo" class="w-full max-w-xs" disabled>
  <NativeSelect.Option value=""></NativeSelect.Option>
  <NativeSelect.Option value="todo">To do</NativeSelect.Option>
  <NativeSelect.Option value="in-progress">In progress</NativeSelect.Option>
  <NativeSelect.Option value="done">Done</NativeSelect.Option>
</NativeSelect.Root>
```

## Invalid

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as NativeSelect from '#lib/components/ui/native-select/index.js';
</script>

<Field.Field class="max-w-xs" data-invalid>
  <NativeSelect.Root label="Status" aria-invalid aria-describedby="status-error">
    <NativeSelect.Option value=""></NativeSelect.Option>
    <NativeSelect.Option value="todo">To do</NativeSelect.Option>
    <NativeSelect.Option value="in-progress">In progress</NativeSelect.Option>
    <NativeSelect.Option value="done">Done</NativeSelect.Option>
  </NativeSelect.Root>
  <Field.Error id="status-error">Select a status.</Field.Error>
</Field.Field>
```

## Native Select vs Select

- Use `NativeSelect` for native browser behavior, better performance, or menus that are optimized for mobile.
- Use `Select` for custom styling, animations, or complex interactions.
