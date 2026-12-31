---
title: Select
description: Displays a list of options for the user to pick from—triggered by a button.
doc: https://bits-ui.com/docs/components/select
api: https://bits-ui.com/docs/components/select#api-reference
material: https://m3.material.io/components/menus/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'blueberry', label: 'Blueberry' },
    { value: 'grapes', label: 'Grapes' },
    { value: 'pineapple', label: 'Pineapple' },
  ];

  let value = $state('');
</script>

<Select.Root type="single" items={fruits} bind:value>
  <Select.Trigger label="Fruit" class="w-full max-w-xs">
    <Select.Value />
  </Select.Trigger>
  <Select.Content>
    <Select.Group>
      {#each fruits as item (item.value)}
        <Select.Item value={item.value} label={item.label} />
      {/each}
    </Select.Group>
  </Select.Content>
</Select.Root>
```

## Installation

<InstallCommand name="select" />

## Usage

```svelte
<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';
</script>

<Select.Root type="single">
  <Select.Trigger label="Theme" class="w-full max-w-xs">
    <Select.Value />
  </Select.Trigger>
  <Select.Content>
    <Select.Group>
      <Select.Item value="light" label="Light" />
      <Select.Item value="dark" label="Dark" />
      <Select.Item value="system" label="System" />
    </Select.Group>
  </Select.Content>
</Select.Root>
```

## Variant

`Select.Trigger` can be `filled` or `outlined`, like an [input](/docs/components/input).

```svelte run
<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'blueberry', label: 'Blueberry' },
    { value: 'grapes', label: 'Grapes' },
    { value: 'pineapple', label: 'Pineapple' },
  ];

  let value = $state('');
</script>

<Select.Root type="single" items={fruits} bind:value>
  <Select.Trigger variant="outlined" label="Fruit" class="w-full max-w-xs">
    <Select.Value />
  </Select.Trigger>
  <Select.Content>
    <Select.Group>
      {#each fruits as item (item.value)}
        <Select.Item value={item.value} label={item.label} />
      {/each}
    </Select.Group>
  </Select.Content>
</Select.Root>
```

## Placeholder

Without a `label`, use a placeholder and name the trigger with a `Field.Label` or an `aria-label`.

```svelte run
<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'blueberry', label: 'Blueberry' },
    { value: 'grapes', label: 'Grapes' },
    { value: 'pineapple', label: 'Pineapple' },
  ];

  let value = $state('');
</script>

<Select.Root type="single" items={fruits} bind:value>
  <Select.Trigger aria-label="Fruit" class="w-full max-w-xs">
    <Select.Value placeholder="Select a fruit" />
  </Select.Trigger>
  <Select.Content>
    <Select.Group>
      {#each fruits as item (item.value)}
        <Select.Item value={item.value} label={item.label} />
      {/each}
    </Select.Group>
  </Select.Content>
</Select.Root>
```

## Groups

Groups that follow each other are separated by a gap. Use `Select.GroupHeading` to name them.

```svelte run
<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';

  const groups = [
    { label: 'Fruits', items: ['Apple', 'Banana', 'Grapes'] },
    { label: 'Vegetables', items: ['Carrot', 'Broccoli', 'Spinach'] },
  ];

  let value = $state('Banana');
</script>

<Select.Root type="single" bind:value>
  <Select.Trigger label="Food" class="w-full max-w-xs">
    <Select.Value />
  </Select.Trigger>
  <Select.Content>
    {#each groups as group (group.label)}
      <Select.Group>
        <Select.GroupHeading>{group.label}</Select.GroupHeading>
        {#each group.items as item (item)}
          <Select.Item value={item} label={item} />
        {/each}
      </Select.Group>
    {/each}
  </Select.Content>
</Select.Root>
```

## Multiple

Set `type="multiple"` to select more than one item.

```svelte run
<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'blueberry', label: 'Blueberry' },
    { value: 'grapes', label: 'Grapes' },
    { value: 'pineapple', label: 'Pineapple' },
  ];

  let value = $state(['apple', 'grapes']);
</script>

<Select.Root type="multiple" items={fruits} bind:value>
  <Select.Trigger label="Fruit" class="w-full max-w-xs">
    <Select.Value />
  </Select.Trigger>
  <Select.Content>
    <Select.Group>
      {#each fruits as item (item.value)}
        <Select.Item value={item.value} label={item.label} />
      {/each}
    </Select.Group>
  </Select.Content>
</Select.Root>
```

## Scrollable

```svelte run
<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';

  const years = Array.from({ length: 50 }, (_, i) => {
    const year = String(2026 - i);
    return { value: year, label: year };
  });

  let value = $state('2012');
</script>

<Select.Root type="single" items={years} bind:value>
  <Select.Trigger label="Year" class="w-full max-w-xs">
    <Select.Value />
  </Select.Trigger>
  <Select.Content class="max-h-72">
    <Select.Group>
      {#each years as item (item.value)}
        <Select.Item value={item.value} label={item.label} />
      {/each}
    </Select.Group>
  </Select.Content>
</Select.Root>
```

## Disabled

```svelte run
<script lang="ts">
  import * as Select from '#lib/components/ui/select/index.js';

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'blueberry', label: 'Blueberry' },
    { value: 'grapes', label: 'Grapes' },
    { value: 'pineapple', label: 'Pineapple' },
  ];

  let value = $state('apple');
</script>

<Select.Root type="single" items={fruits} bind:value disabled>
  <Select.Trigger label="Fruit" class="w-full max-w-xs">
    <Select.Value />
  </Select.Trigger>
  <Select.Content>
    <Select.Group>
      {#each fruits as item (item.value)}
        <Select.Item value={item.value} label={item.label} />
      {/each}
    </Select.Group>
  </Select.Content>
</Select.Root>
```

## Invalid

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as Select from '#lib/components/ui/select/index.js';

  const fruits = [
    { value: 'apple', label: 'Apple' },
    { value: 'banana', label: 'Banana' },
    { value: 'blueberry', label: 'Blueberry' },
    { value: 'grapes', label: 'Grapes' },
    { value: 'pineapple', label: 'Pineapple' },
  ];

  let value = $state('');
</script>

<Field.Field class="max-w-xs" data-invalid>
  <Select.Root type="single" items={fruits} bind:value>
    <Select.Trigger label="Fruit" aria-invalid aria-describedby="fruit-error">
      <Select.Value />
    </Select.Trigger>
    <Select.Content>
      <Select.Group>
        {#each fruits as item (item.value)}
          <Select.Item value={item.value} label={item.label} />
        {/each}
      </Select.Group>
    </Select.Content>
  </Select.Root>
  <Field.Error id="fruit-error">Select a fruit.</Field.Error>
</Field.Field>
```
