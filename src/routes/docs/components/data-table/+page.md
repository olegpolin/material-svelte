---
title: Data Table
description: Powerful table and datagrids built using TanStack Table.
doc: https://tanstack.com/table/latest/docs/framework/svelte/quick-start
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import arrowDownwardIcon from '@material-symbols/svg-600/rounded/arrow_downward.svg?raw';
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import swapVertIcon from '@material-symbols/svg-600/rounded/swap_vert.svg?raw';
  import {
    columnFilteringFeature,
    columnVisibilityFeature,
    createColumnHelper,
    createFilteredRowModel,
    createPaginatedRowModel,
    createSortedRowModel,
    createTable,
    filterFn_includesString,
    FlexRender,
    renderSnippet,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,
    sortFn_alphanumeric,
    sortFn_basic,
    sortFn_text,
    tableFeatures,
    type Column,
    type Row,
  } from '@tanstack/svelte-table';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Table from '#lib/components/ui/table/index.js';

  type Payment = {
    id: string;
    email: string;
    status: 'pending' | 'success' | 'failed';
    amount: number;
  };

  const data: Payment[] = [
    { id: '1', email: 'ana@example.com', status: 'success', amount: 316 },
    { id: '2', email: 'ben@example.com', status: 'success', amount: 242 },
    { id: '3', email: 'carla@example.com', status: 'pending', amount: 837 },
    { id: '4', email: 'david@example.com', status: 'success', amount: 874 },
    { id: '5', email: 'emma@example.com', status: 'failed', amount: 721 },
    { id: '6', email: 'felix@example.com', status: 'pending', amount: 129 },
    { id: '7', email: 'grace@example.com', status: 'success', amount: 460 },
  ];

  const features = tableFeatures({
    columnFilteringFeature,
    columnVisibilityFeature,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,
    filteredRowModel: createFilteredRowModel(),
    paginatedRowModel: createPaginatedRowModel(),
    sortedRowModel: createSortedRowModel(),
    filterFns: { includesString: filterFn_includesString },
    sortFns: { alphanumeric: sortFn_alphanumeric, basic: sortFn_basic, text: sortFn_text },
  });

  type PaymentColumn = Pick<Column<typeof features, Payment>, 'getIsSorted' | 'toggleSorting'>;
  type PaymentRow = Row<typeof features, Payment>;

  const columnHelper = createColumnHelper<typeof features, Payment>();
  const columns = columnHelper.columns([
    columnHelper.display({
      id: 'select',
      enableHiding: false,
      header: () => renderSnippet(selectAll),
      cell: ({ row }) => renderSnippet(select, row),
    }),
    columnHelper.accessor('email', {
      header: ({ column }) => renderSnippet(sortable, { column, label: 'Email' }),
    }),
    columnHelper.accessor('status', {
      header: 'Status',
      cell: ({ row }) => renderSnippet(status, row),
    }),
    columnHelper.accessor('amount', {
      header: ({ column }) => renderSnippet(sortable, { column, label: 'Amount' }),
      cell: ({ row }) => renderSnippet(amount, row),
    }),
  ]);

  const table = createTable({
    features,
    data,
    columns,
    getRowId: (payment) => payment.id,
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  });

  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
</script>

{#snippet selectAll()}
  <Checkbox
    aria-label="Select all"
    checked={table.getIsAllPageRowsSelected()}
    indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
    onCheckedChange={(value) => table.toggleAllPageRowsSelected(value)}
  />
{/snippet}

{#snippet select(row: PaymentRow)}
  <Checkbox
    aria-label="Select {row.original.email}"
    checked={row.getIsSelected()}
    onCheckedChange={(value) => row.toggleSelected(value)}
  />
{/snippet}

{#snippet sortable({ column, label }: { column: PaymentColumn; label: string })}
  {const sorted = $derived(column.getIsSorted())}
  <Button
    variant="text"
    size="xs"
    class="-ms-3 text-on-surface-variant"
    onclick={() => column.toggleSorting(sorted === 'asc')}
  >
    {label}
    <Icon
      icon={
        sorted === 'asc' ? arrowUpwardIcon : sorted === 'desc' ? arrowDownwardIcon : swapVertIcon
      }
      data-icon="inline-end"
    />
  </Button>
{/snippet}

{#snippet status(row: PaymentRow)}
  <Badge variant={row.original.status === 'success' ? 'tonal' : 'outlined'} class="capitalize">
    {row.original.status}
  </Badge>
{/snippet}

{#snippet amount(row: PaymentRow)}
  <span class="tabular-nums">{currency.format(row.original.amount)}</span>
{/snippet}

<div class="flex w-full flex-col gap-4">
  <div class="flex items-center justify-between gap-4">
    <Input
      label="Filter emails"
      class="max-w-60"
      bind:value={
        () => (table.getColumn('email')?.getFilterValue() as string) ?? '',
        (value) => table.getColumn('email')?.setFilterValue(value)
      }
    />
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button {...props} variant="outlined">
            Columns <Icon icon={keyboardArrowDownIcon} data-icon="inline-end" />
          </Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end">
        <DropdownMenu.Group>
          {#each
            table.getAllColumns().filter((column) => column.getCanHide()) as column (column.id)
          }
            <DropdownMenu.CheckboxItem
              class="capitalize"
              bind:checked={() => column.getIsVisible(), (value) => column.toggleVisibility(value)}
            >
              {column.id}
            </DropdownMenu.CheckboxItem>
          {/each}
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </div>

  <Table.Root>
    <Table.Header>
      {#each table.getHeaderGroups() as headerGroup (headerGroup.id)}
        <Table.Row>
          {#each headerGroup.headers as header (header.id)}
            <Table.Head>
              {#if !header.isPlaceholder}<FlexRender {header} />{/if}
            </Table.Head>
          {/each}
        </Table.Row>
      {/each}
    </Table.Header>
    <Table.Body>
      {#each table.getRowModel().rows as row (row.id)}
        <Table.Row data-state={row.getIsSelected() && 'selected'}>
          {#each row.getVisibleCells() as cell (cell.id)}
            <Table.Cell><FlexRender {cell} /></Table.Cell>
          {/each}
        </Table.Row>
      {:else}
        <Table.Row>
          <Table.Cell colspan={columns.length} class="h-24 text-center">No results</Table.Cell>
        </Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>

  <div class="flex items-center gap-2">
    <div class="flex-1 type-body-md text-on-surface-variant">
      {table.getFilteredSelectedRowModel().rows.length} of
      {table.getFilteredRowModel().rows.length} selected
    </div>
    <Button
      variant="text"
      onclick={() => table.previousPage()}
      disabled={!table.getCanPreviousPage()}
    >
      Previous
    </Button>
    <Button variant="text" onclick={() => table.nextPage()} disabled={!table.getCanNextPage()}>
      Next
    </Button>
  </div>
</div>
```

Every data table is different. So this is not a component, but a guide to build your own with [TanStack Table](https://tanstack.com/table) and the [table](/docs/components/table) component.

## Installation

Add the table component and TanStack Table 9.

<InstallCommand name="table" />

```bash
npm install @tanstack/svelte-table@^9
```

## Features

List the features that your table uses. The others are not added to your bundle.

```ts
const features = tableFeatures({
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: { text: sortFn_text },
});
```

## Columns

The columns define which data is shown, and how. By default, a cell shows its value as text.

```ts
const columnHelper = createColumnHelper<typeof features, Payment>();

const columns = columnHelper.columns([
  columnHelper.accessor('email', { header: 'Email' }),
  columnHelper.accessor('status', {
    header: 'Status',
    cell: ({ row }) => renderSnippet(status, row),
  }),
]);
```

Use `renderSnippet` to show a snippet, or `renderComponent` to show a component. A `display` column has no data. Use it for checkboxes and actions.

## Table

Pass the features, data and columns to `createTable`. If your data changes, use a getter.

```ts
let { data }: { data: Payment[] } = $props();

const table = createTable({
  features,
  columns,
  get data() {
    return data;
  },
});
```

Then loop over the rows and render each cell with `FlexRender`. Do the same with `table.getHeaderGroups()` for the headers.

```svelte
{#each table.getRowModel().rows as row (row.id)}
  <Table.Row>
    {#each row.getVisibleCells() as cell (cell.id)}
      <Table.Cell><FlexRender {cell} /></Table.Cell>
    {/each}
  </Table.Row>
{/each}
```

## Controls

The table manages its own state. Read and change it with the methods of the table, its columns and its rows.

- **Sorting:** `column.getIsSorted()` and `column.toggleSorting()`
- **Filtering:** `column.getFilterValue()` and `column.setFilterValue()`
- **Visibility:** `column.getIsVisible()` and `column.toggleVisibility()`
- **Selection:** `row.getIsSelected()` and `row.toggleSelected()`
- **Pagination:** `table.nextPage()`, `table.previousPage()` and `table.setPageSize()`

To use a part of the state outside of the table, create it with `createTableState`.

```ts
const [rowSelection, setRowSelection] = createTableState<RowSelectionState>({});

const table = createTable({
  // ...
  state: {
    get rowSelection() {
      return rowSelection();
    },
  },
  onRowSelectionChange: setRowSelection,
});
```
