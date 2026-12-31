---
title: Pagination
description: Pagination with page navigation, next and previous links.
doc: https://bits-ui.com/docs/components/pagination
api: https://bits-ui.com/docs/components/pagination#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Pagination from '#lib/components/ui/pagination/index.js';
</script>

<Pagination.Root count={100} perPage={10} page={2}>
  {#snippet children({ pages, currentPage })}
    <Pagination.Content>
      <Pagination.Item>
        <Pagination.Previous />
      </Pagination.Item>
      {#each pages as page (page.key)}
        <Pagination.Item>
          {#if page.type === 'ellipsis'}
            <Pagination.Ellipsis />
          {:else}
            <Pagination.Link {page} isActive={currentPage === page.value} />
          {/if}
        </Pagination.Item>
      {/each}
      <Pagination.Item>
        <Pagination.Next />
      </Pagination.Item>
    </Pagination.Content>
  {/snippet}
</Pagination.Root>
```

## Installation

<InstallCommand name="pagination" />

## Usage

```svelte
<script lang="ts">
  import * as Pagination from '#lib/components/ui/pagination/index.js';
</script>

<Pagination.Root count={100} perPage={10}>
  {#snippet children({ pages, currentPage })}
    <Pagination.Content>
      <Pagination.Item>
        <Pagination.Previous />
      </Pagination.Item>
      {#each pages as page (page.key)}
        <Pagination.Item>
          {#if page.type === 'ellipsis'}
            <Pagination.Ellipsis />
          {:else}
            <Pagination.Link {page} isActive={currentPage === page.value} />
          {/if}
        </Pagination.Item>
      {/each}
      <Pagination.Item>
        <Pagination.Next />
      </Pagination.Item>
    </Pagination.Content>
  {/snippet}
</Pagination.Root>
```

## Simple

Leave out the previous and next buttons for a short list of pages.

```svelte run
<script lang="ts">
  import * as Pagination from '#lib/components/ui/pagination/index.js';
</script>

<Pagination.Root count={50} perPage={10} page={2}>
  {#snippet children({ pages, currentPage })}
    <Pagination.Content>
      {#each pages as page (page.key)}
        {#if page.type === 'page'}
          <Pagination.Item>
            <Pagination.Link {page} isActive={currentPage === page.value} />
          </Pagination.Item>
        {/if}
      {/each}
    </Pagination.Content>
  {/snippet}
</Pagination.Root>
```

## Previous and next only

Leave out the page numbers when they do not help, for example below a table.

```svelte run
<script lang="ts">
  import * as Pagination from '#lib/components/ui/pagination/index.js';
</script>

<div class="flex w-full max-w-md items-center justify-between type-body-md text-on-surface-variant">
  Rows 1–25 of 100
  <Pagination.Root count={100} perPage={25} class="mx-0 w-auto">
    <Pagination.Content>
      <Pagination.Item>
        <Pagination.Previous />
      </Pagination.Item>
      <Pagination.Item>
        <Pagination.Next />
      </Pagination.Item>
    </Pagination.Content>
  </Pagination.Root>
</div>
```
