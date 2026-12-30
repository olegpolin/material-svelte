<script lang="ts">
  import arrowDownwardIcon from '@material-symbols/svg-600/rounded/arrow_downward.svg?raw';
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import chevronLeftIcon from '@material-symbols/svg-600/rounded/chevron_left.svg?raw';
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import swapVertIcon from '@material-symbols/svg-600/rounded/swap_vert.svg?raw';
  import viewColumnIcon from '@material-symbols/svg-600/rounded/view_column.svg?raw';
  import {
    columnVisibilityFeature,
    createColumnHelper,
    createPaginatedRowModel,
    createSortedRowModel,
    createTable,
    FlexRender,
    renderSnippet,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,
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
  import { Progress } from '#lib/components/ui/progress/index.js';
  import * as Table from '#lib/components/ui/table/index.js';
  import type { Project } from '../data.js';

  let { data }: { data: Project[] } = $props();

  const features = tableFeatures({
    columnVisibilityFeature,
    rowPaginationFeature,
    rowSelectionFeature,
    rowSortingFeature,
    paginatedRowModel: createPaginatedRowModel(),
    sortedRowModel: createSortedRowModel(),
    sortFns: { basic: sortFn_basic, text: sortFn_text },
  });

  type SortableColumn = Pick<Column<typeof features, Project>, 'getIsSorted' | 'toggleSorting'>;
  type ProjectRow = Row<typeof features, Project>;

  const columnHelper = createColumnHelper<typeof features, Project>();
  const columns = columnHelper.columns([
    columnHelper.display({
      id: 'select',
      enableHiding: false,
      header: () => renderSnippet(selectAll),
      cell: ({ row }) => renderSnippet(select, row),
    }),
    columnHelper.accessor('name', {
      enableHiding: false,
      header: ({ column }) => renderSnippet(sortable, { column, label: 'Project' }),
    }),
    columnHelper.accessor('team', { header: 'Team' }),
    columnHelper.accessor('owner', { header: 'Owner' }),
    columnHelper.accessor((project) => (project.progress === 100 ? 'Done' : 'In progress'), {
      id: 'status',
      header: 'Status',
      cell: ({ row }) => renderSnippet(status, row),
    }),
    columnHelper.accessor('progress', {
      header: ({ column }) => renderSnippet(sortable, { column, label: 'Progress' }),
      cell: ({ row }) => renderSnippet(progress, row),
    }),
  ]);

  const table = createTable({
    features,
    columns,
    get data() {
      return data;
    },
    getRowId: (project) => project.name,
    initialState: { pagination: { pageIndex: 0, pageSize: 6 } },
  });

  const pagination = $derived(table.atoms.pagination.get());
</script>

{#snippet selectAll()}
  <Checkbox
    aria-label="Select all"
    checked={table.getIsAllPageRowsSelected()}
    indeterminate={table.getIsSomePageRowsSelected() && !table.getIsAllPageRowsSelected()}
    onCheckedChange={(value) => table.toggleAllPageRowsSelected(value)}
  />
{/snippet}

{#snippet select(row: ProjectRow)}
  <Checkbox
    aria-label="Select {row.original.name}"
    checked={row.getIsSelected()}
    onCheckedChange={(value) => row.toggleSelected(value)}
  />
{/snippet}

{#snippet sortable({ column, label }: { column: SortableColumn; label: string })}
  {const sorted = $derived(column.getIsSorted())}
  <Button
    variant="text"
    size="xs"
    class="-ms-3 text-on-surface-variant"
    onclick={() => column.toggleSorting(sorted === 'asc')}
  >
    {label}
    <Icon
      icon={{ asc: arrowUpwardIcon, desc: arrowDownwardIcon, false: swapVertIcon }[`${sorted}`]}
      data-icon="inline-end"
    />
  </Button>
{/snippet}

{#snippet status(row: ProjectRow)}
  {#if row.original.progress === 100}
    <Badge variant="tonal"><Icon icon={checkIcon} data-icon="inline-start" />Done</Badge>
  {:else}
    <Badge variant="outlined">In progress</Badge>
  {/if}
{/snippet}

{#snippet progress(row: ProjectRow)}
  <div class="flex min-w-40 items-center gap-3">
    <Progress value={row.original.progress} aria-label="Progress of {row.original.name}" />
    <span class="w-9 text-end tabular-nums">{row.original.progress}%</span>
  </div>
{/snippet}

<section class="flex flex-col gap-4">
  <div class="flex items-center justify-between gap-4 ps-4">
    <h2 class="type-title-lg">Projects</h2>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Button {...props} variant="tonal"><Icon icon={viewColumnIcon} />Columns</Button>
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
            <Table.Head><FlexRender {header} /></Table.Head>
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
      {/each}
    </Table.Body>
  </Table.Root>

  <div class="flex items-center gap-2 ps-4 type-body-md text-on-surface-variant">
    <p class="flex-1">{table.getSelectedRowModel().rows.length} of {data.length} selected</p>
    <p>Page {pagination.pageIndex + 1} of {table.getPageCount()}</p>
    <Button
      variant="text"
      size="icon-sm"
      aria-label="Previous page"
      disabled={!table.getCanPreviousPage()}
      onclick={() => table.previousPage()}
    >
      <Icon icon={chevronLeftIcon} class="rtl:-scale-x-100" />
    </Button>
    <Button
      variant="text"
      size="icon-sm"
      aria-label="Next page"
      disabled={!table.getCanNextPage()}
      onclick={() => table.nextPage()}
    >
      <Icon icon={chevronRightIcon} class="rtl:-scale-x-100" />
    </Button>
  </div>
</section>
