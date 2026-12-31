---
title: Table
description: A responsive table component.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';

  const invoices = [
    { id: 'INV001', status: 'Paid', method: 'Credit card', amount: '$250.00' },
    { id: 'INV002', status: 'Pending', method: 'PayPal', amount: '$150.00' },
    { id: 'INV003', status: 'Unpaid', method: 'Bank transfer', amount: '$350.00' },
    { id: 'INV004', status: 'Paid', method: 'Credit card', amount: '$450.00' },
  ];
</script>

<Table.Root>
  <Table.Caption>Your recent invoices.</Table.Caption>
  <Table.Header>
    <Table.Row>
      <Table.Head>Invoice</Table.Head>
      <Table.Head>Status</Table.Head>
      <Table.Head>Method</Table.Head>
      <Table.Head class="text-end">Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each invoices as { id, status, method, amount } (id)}
      <Table.Row>
        <Table.Cell>{id}</Table.Cell>
        <Table.Cell>{status}</Table.Cell>
        <Table.Cell>{method}</Table.Cell>
        <Table.Cell class="text-end tabular-nums">{amount}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
```

## Installation

<InstallCommand name="table" />

## Usage

```svelte
<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head>Name</Table.Head>
      <Table.Head>Amount</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Coffee</Table.Cell>
      <Table.Cell>$4.00</Table.Cell>
    </Table.Row>
  </Table.Body>
</Table.Root>
```

A table that is wider than its container scrolls horizontally.

## Footer

Use `Table.Footer` for a summary of the columns.

```svelte run
<script lang="ts">
  import * as Table from '#lib/components/ui/table/index.js';
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head>Product</Table.Head>
      <Table.Head class="text-end">Price</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    <Table.Row>
      <Table.Cell>Keyboard</Table.Cell>
      <Table.Cell class="text-end tabular-nums">$129.00</Table.Cell>
    </Table.Row>
    <Table.Row>
      <Table.Cell>Mouse</Table.Cell>
      <Table.Cell class="text-end tabular-nums">$49.00</Table.Cell>
    </Table.Row>
  </Table.Body>
  <Table.Footer>
    <Table.Row>
      <Table.Cell>Total</Table.Cell>
      <Table.Cell class="text-end tabular-nums">$178.00</Table.Cell>
    </Table.Row>
  </Table.Footer>
</Table.Root>
```

## Selection

Set `data-state="selected"` on a row to highlight it.

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  let files = $state([
    { name: 'Budget', size: '24 KB', selected: true },
    { name: 'Proposal', size: '1.2 MB', selected: false },
    { name: 'Roadmap', size: '310 KB', selected: false },
  ]);
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head><span class="sr-only">Select</span></Table.Head>
      <Table.Head class="w-full">Name</Table.Head>
      <Table.Head class="text-end">Size</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each files as file (file.name)}
      <Table.Row data-state={file.selected && 'selected'}>
        <Table.Cell>
          <Checkbox bind:checked={file.selected} aria-label="Select {file.name}" />
        </Table.Cell>
        <Table.Cell>{file.name}</Table.Cell>
        <Table.Cell class="text-end tabular-nums">{file.size}</Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
```

## Actions

Use a [dropdown menu](/docs/components/dropdown-menu) for the actions of a row.

```svelte run
<script lang="ts">
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  const products = [
    { name: 'Headphones', price: '$199.00' },
    { name: 'Speaker', price: '$89.00' },
  ];
</script>

<Table.Root>
  <Table.Header>
    <Table.Row>
      <Table.Head class="w-full">Product</Table.Head>
      <Table.Head class="text-end">Price</Table.Head>
      <Table.Head><span class="sr-only">Actions</span></Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each products as { name, price } (name)}
      <Table.Row>
        <Table.Cell>{name}</Table.Cell>
        <Table.Cell class="text-end tabular-nums">{price}</Table.Cell>
        <Table.Cell>
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              {#snippet child({ props })}
                <Button {...props} variant="text" size="icon-xs" aria-label="Actions for {name}">
                  <Icon icon={moreVertIcon} />
                </Button>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="end">
              <DropdownMenu.Group>
                <DropdownMenu.Item>Edit</DropdownMenu.Item>
                <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
              </DropdownMenu.Group>
              <DropdownMenu.Separator />
              <DropdownMenu.Group>
                <DropdownMenu.Item variant="error">Delete</DropdownMenu.Item>
              </DropdownMenu.Group>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
```

To add sorting, filters and pagination, build a [data table](/docs/components/data-table).
