---
title: File Tree
description: The files an agent changed, as a folder tree.
---

```svelte run
<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import draftIcon from '@material-symbols/svg-600/rounded/draft.svg?raw';
  import folderIcon from '@material-symbols/svg-600/rounded/folder.svg?raw';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';

  type Node = { name: string; path: string; children?: Node[] };

  const nodes: Node[] = [
    {
      name: 'routes',
      path: 'routes',
      children: [
        { name: '+layout.svelte', path: 'routes/+layout.svelte' },
        { name: '+page.svelte', path: 'routes/+page.svelte' },
      ],
    },
    {
      name: 'lib',
      path: 'lib',
      children: [
        {
          name: 'ui',
          path: 'lib/ui',
          children: [{ name: 'button.svelte', path: 'lib/ui/button.svelte' }],
        },
        { name: 'login-form.svelte', path: 'lib/login-form.svelte' },
      ],
    },
  ];

  let selected = $state('lib/ui/button.svelte');
</script>

{#snippet tree(node: Node)}
  {#if node.children}
    <Collapsible.Root open>
      <Collapsible.Trigger>
        {#snippet child({ props })}
          <Item.Root {...props} size="xs">
            <Item.Media variant="icon">
              <Icon
                icon={chevronRightIcon}
                class="transition-[rotate] spring-fast in-aria-expanded:rotate-90 rtl:rotate-180 rtl:in-aria-expanded:rotate-90"
              />
              <Icon icon={folderIcon} />
            </Item.Media>
            <Item.Content><Item.Title>{node.name}</Item.Title></Item.Content>
          </Item.Root>
        {/snippet}
      </Collapsible.Trigger>
      <Collapsible.Content class="ps-6">
        {#each node.children as child (child.path)}
          {@render tree(child)}
        {/each}
      </Collapsible.Content>
    </Collapsible.Root>
  {:else}
    <Item.Root
      size="xs"
      class="ps-10"
      selected={node.path === selected}
      aria-current={node.path === selected}
      onclick={() => (selected = node.path)}
    >
      <Item.Media variant="icon"><Icon icon={draftIcon} /></Item.Media>
      <Item.Content><Item.Title>{node.name}</Item.Title></Item.Content>
    </Item.Root>
  {/if}
{/snippet}

<div class="w-full max-w-xs">
  {#each nodes as node (node.path)}
    {@render tree(node)}
  {/each}
</div>
```

A folder is a [Collapsible](/docs/components/collapsible) and a file is an [Item](/docs/components/item). For a single file, use a [Tool](/docs/ai-elements/tool) line.

## Installation

Add the [Collapsible](/docs/components/collapsible) and [Item](/docs/components/item) components.

## Usage

Render the nodes with a snippet that calls itself for each folder.

```svelte
{#snippet tree(node: Node)}
  {#if node.children}
    <Collapsible.Root open>
      <Collapsible.Trigger>{node.name}</Collapsible.Trigger>
      <Collapsible.Content class="ps-6">
        {#each node.children as child (child.path)}
          {@render tree(child)}
        {/each}
      </Collapsible.Content>
    </Collapsible.Root>
  {:else}
    <Item.Root size="xs" selected={node.path === selected} onclick={() => (selected = node.path)}>
      {node.name}
    </Item.Root>
  {/if}
{/snippet}
```
