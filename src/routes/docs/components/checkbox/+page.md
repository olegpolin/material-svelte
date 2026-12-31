---
title: Checkbox
description: A control that allows the user to toggle between checked and not checked.
doc: https://bits-ui.com/docs/components/checkbox
api: https://bits-ui.com/docs/components/checkbox#api-reference
material: https://m3.material.io/components/checkbox/overview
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
  <Checkbox id="terms" checked />
  <Label for="terms">Accept terms and conditions</Label>
</div>
```

## Installation

<InstallCommand name="checkbox" />

## Usage

```svelte
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
</script>

<Checkbox />
```

## Checked state

Use `checked` and `indeterminate` to control the checkbox. Both can be bound.

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';

  const toppings = $state([
    { id: 'pickles', label: 'Pickles', checked: true },
    { id: 'tomato', label: 'Tomato', checked: false },
    { id: 'lettuce', label: 'Lettuce', checked: false },
  ]);

  const count = $derived(toppings.filter((topping) => topping.checked).length);

  function setAll(checked: boolean) {
    for (const topping of toppings) topping.checked = checked;
  }
</script>

<Field.Group class="max-w-48">
  <Field.Field orientation="horizontal">
    <Checkbox
      id="toppings"
      bind:checked={() => count === toppings.length, setAll}
      indeterminate={count > 0 && count < toppings.length}
    />
    <Field.Label for="toppings">Toppings</Field.Label>
  </Field.Field>
  {#each toppings as topping (topping.id)}
    <Field.Field orientation="horizontal" class="ps-9">
      <Checkbox id={topping.id} bind:checked={topping.checked} />
      <Field.Label for={topping.id}>{topping.label}</Field.Label>
    </Field.Field>
  {/each}
</Field.Group>
```

## Description

Use `Field.Content` and `Field.Description` to add supporting text.

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
</script>

<Field.Field orientation="horizontal" class="max-w-sm">
  <Checkbox id="share" aria-describedby="share-description" checked />
  <Field.Content>
    <Field.Label for="share">Share usage data</Field.Label>
    <Field.Description id="share-description">
      Help improve the app by sending anonymous statistics.
    </Field.Description>
  </Field.Content>
</Field.Field>
```

## Invalid

Set `aria-invalid` on the checkbox and `data-invalid` on the field.

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
</script>

<Field.Field orientation="horizontal" class="w-fit" data-invalid>
  <Checkbox id="terms-invalid" aria-invalid />
  <Field.Label for="terms-invalid">Accept terms and conditions</Field.Label>
</Field.Field>
```

## Disabled

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
</script>

<Field.Group class="max-w-48">
  <Field.Field orientation="horizontal" data-disabled="true">
    <Checkbox id="receipt" disabled />
    <Field.Label for="receipt">Send a receipt</Field.Label>
  </Field.Field>
  <Field.Field orientation="horizontal" data-disabled="true">
    <Checkbox id="save-card" checked disabled />
    <Field.Label for="save-card">Save the card</Field.Label>
  </Field.Field>
</Field.Group>
```

## Group

Use `Field.Set` and `Field.Legend` to name a list of checkboxes.

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';

  const items = [
    { id: 'hard-disks', label: 'Hard disks', checked: true },
    { id: 'external-disks', label: 'External disks', checked: true },
    { id: 'servers', label: 'Connected servers', checked: false },
  ];
</script>

<Field.Set class="w-full max-w-xs">
  <Field.Legend>Show on the desktop</Field.Legend>
  <Field.Description>Select the items to show on the desktop.</Field.Description>
  <Field.Group data-slot="checkbox-group">
    {#each items as item (item.id)}
      <Field.Field orientation="horizontal">
        <Checkbox id={item.id} name="desktop" value={item.id} checked={item.checked} />
        <Field.Label for={item.id}>{item.label}</Field.Label>
      </Field.Field>
    {/each}
  </Field.Group>
</Field.Set>
```

## Table

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  const files = [
    { name: 'Budget', owner: 'Sarah Chen' },
    { name: 'Itinerary', owner: 'Marcus Rodriguez' },
    { name: 'Packing list', owner: 'Priya Patel' },
  ];

  let selected = $state(['Budget']);
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head class="w-12">
        <Checkbox
          aria-label="Select all"
          checked={selected.length === files.length}
          indeterminate={selected.length > 0 && selected.length < files.length}
          onCheckedChange={(checked) => (selected = checked ? files.map(({ name }) => name) : [])}
        />
      </Table.Head>
      <Table.Head>Name</Table.Head>
      <Table.Head>Owner</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each files as file (file.name)}
      <Table.Row data-state={selected.includes(file.name) ? 'selected' : undefined}>
        <Table.Cell>
          <Checkbox
            aria-label="Select {file.name}"
            checked={selected.includes(file.name)}
            onCheckedChange={(checked) =>
              (selected = checked
                ? [...selected, file.name]
                : selected.filter((name) => name !== file.name))
            }
          />
        </Table.Cell>
        <Table.Cell>{file.name}</Table.Cell>
        <Table.Cell>{file.owner}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
```
