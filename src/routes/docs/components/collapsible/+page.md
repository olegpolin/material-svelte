---
title: Collapsible
description: An interactive component which expands/collapses a panel.
doc: https://bits-ui.com/docs/components/collapsible
api: https://bits-ui.com/docs/components/collapsible#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import unfoldMoreIcon from '@material-symbols/svg-600/rounded/unfold_more.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
</script>

<Collapsible.Root class="w-full max-w-sm">
  <Item.Root variant="segmented">
    <Item.Content>
      <Item.Title>Order 4189</Item.Title>
      <Item.Description>Shipped</Item.Description>
    </Item.Content>
    <Item.Actions>
      <Collapsible.Trigger>
        {#snippet child({ props })}
          <Button {...props} variant="text" size="icon-sm" aria-label="Toggle details">
            <Icon icon={unfoldMoreIcon} />
          </Button>
        {/snippet}
      </Collapsible.Trigger>
    </Item.Actions>
  </Item.Root>
  <Collapsible.Content>
    <Item.Group class="pt-2">
      <Item.Root variant="segmented">
        <Item.Content><Item.Title>Shipping address</Item.Title></Item.Content>
        <Item.Actions>100 Market St</Item.Actions>
      </Item.Root>
      <Item.Root variant="segmented">
        <Item.Content><Item.Title>Headphones</Item.Title></Item.Content>
        <Item.Actions>2</Item.Actions>
      </Item.Root>
    </Item.Group>
  </Collapsible.Content>
</Collapsible.Root>
```

## Installation

<InstallCommand name="collapsible" />

## Usage

```svelte
<script lang="ts">
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
</script>

<Collapsible.Root>
  <Collapsible.Trigger>Can I use this in my project?</Collapsible.Trigger>
  <Collapsible.Content>Yes, it is free and open source.</Collapsible.Content>
</Collapsible.Root>
```

The trigger has no style. Use its `child` snippet to render a [button](/docs/components/button) or another component. For a list of collapsible sections, use an [accordion](/docs/components/accordion).

## Controlled state

Bind `open` to control the state.

```svelte
<script lang="ts">
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';

  let open = $state(false);
</script>

<Collapsible.Root bind:open>
  <Collapsible.Trigger>Title</Collapsible.Trigger>
  <Collapsible.Content>Content</Collapsible.Content>
</Collapsible.Root>
```

## Card

```svelte run
<script lang="ts">
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
</script>

<Collapsible.Root class="w-full max-w-sm">
  <Card.Root variant="outlined">
    <Card.Header>
      <Card.Title>Tomato soup</Card.Title>
      <Card.Description>30 minutes, 4 servings</Card.Description>
      <Card.Action>
        <Collapsible.Trigger>
          {#snippet child({ props })}
            <Button {...props} variant="tonal" size="icon-sm" aria-label="Toggle recipe">
              <Icon
                icon={keyboardArrowDownIcon}
                class="transition-transform spring-fast in-aria-expanded:rotate-180"
              />
            </Button>
          {/snippet}
        </Collapsible.Trigger>
      </Card.Action>
    </Card.Header>
    <Collapsible.Content>
      <Card.Content>
        Roast the tomatoes with garlic and olive oil. Add the stock, let it simmer for ten minutes
        and blend until smooth.
      </Card.Content>
    </Collapsible.Content>
  </Card.Root>
</Collapsible.Root>
```

## File tree

Use nested collapsibles to build a file tree.

```svelte run
<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import draftIcon from '@material-symbols/svg-600/rounded/draft.svg?raw';
  import folderIcon from '@material-symbols/svg-600/rounded/folder-fill.svg?raw';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';

  type Node = { name: string; children?: Node[] };

  const nodes: Node[] = [
    {
      name: 'src',
      children: [
        { name: 'lib', children: [{ name: 'utils.ts' }] },
        { name: 'routes', children: [{ name: '+layout.svelte' }, { name: '+page.svelte' }] },
        { name: 'app.html' },
      ],
    },
    { name: 'package.json' },
  ];
</script>

{#snippet tree(node: Node)}
  {#if node.children}
    <Collapsible.Root open={node.name === 'src'}>
      <Collapsible.Trigger>
        {#snippet child({ props })}
          <Item.Root {...props} size="xs" onclick={props.onclick as () => void}>
            <Item.Media variant="icon">
              <Icon
                icon={chevronRightIcon}
                class="transition-transform spring-fast in-aria-expanded:rotate-90 rtl:rotate-180 rtl:in-aria-expanded:rotate-90"
              />
              <Icon icon={folderIcon} />
            </Item.Media>
            <Item.Content><Item.Title>{node.name}</Item.Title></Item.Content>
          </Item.Root>
        {/snippet}
      </Collapsible.Trigger>
      <Collapsible.Content class="ps-6">
        {#each node.children as child (child.name)}
          {@render tree(child)}
        {/each}
      </Collapsible.Content>
    </Collapsible.Root>
  {:else}
    <Item.Root size="xs" class="ps-10">
      <Item.Media variant="icon"><Icon icon={draftIcon} /></Item.Media>
      <Item.Content><Item.Title>{node.name}</Item.Title></Item.Content>
    </Item.Root>
  {/if}
{/snippet}

<div class="w-full max-w-xs">
  {#each nodes as node (node.name)}
    {@render tree(node)}
  {/each}
</div>
```
