---
title: Inline Citation
description: A source inside a sentence that shows its details on hover.
---

```svelte run
<script lang="ts">
  import { Badge } from '#lib/components/ui/badge/index.js';
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';

  const sources = {
    streaming: {
      url: 'https://svelte.dev/docs/kit/load',
      title: 'Loading data',
      description: 'How a load function streams promises to the browser.',
    },
    await: {
      url: 'https://svelte.dev/docs/svelte/await',
      title: '{#await ...}',
      description: 'Show different content while a promise is pending.',
    },
    chunked: {
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Transfer-Encoding',
      title: 'Transfer-Encoding',
      description: 'Send a response as a series of chunks.',
    },
  };
</script>

{#snippet citation({ url, title, description }: (typeof sources)[keyof typeof sources])}
  {const { hostname } = $derived(new URL(url))}
  <HoverCard.Root openDelay={10} closeDelay={100}>
    <HoverCard.Trigger>
      {#snippet child({ props })}
        <Badge {...props} href={url} target="_blank" rel="noreferrer" variant="tonal">
          {hostname}
        </Badge>
      {/snippet}
    </HoverCard.Trigger>
    <HoverCard.Content class="flex w-64 flex-col gap-1">
      <p class="type-title-sm">{title}</p>
      <p class="type-body-md text-on-surface-variant">{description}</p>
    </HoverCard.Content>
  </HoverCard.Root>
{/snippet}

<div class="flex max-w-sm flex-col gap-3 type-body-lg">
  <p>
    A page can show up before all of its data is ready. Return a promise from the load function and
    SvelteKit streams the result when it resolves. {@render citation(sources.streaming)}
  </p>
  <p>
    Use an await block to show a placeholder until then. {@render citation(sources.await)} The page
    and the data share one response, which the server sends in chunks.
    {@render citation(sources.chunked)}
  </p>
</div>
```

To list the sources after the reply, use [Sources](/docs/ai-elements/sources).

## Installation

Add the [Hover Card](/docs/components/hover-card) and [Badge](/docs/components/badge) components.

## Usage

```svelte
<HoverCard.Root openDelay={10} closeDelay={100}>
  <HoverCard.Trigger>
    {#snippet child({ props })}
      <Badge {...props} href={url} target="_blank" rel="noreferrer" variant="tonal">
        {new URL(url).hostname}
      </Badge>
    {/snippet}
  </HoverCard.Trigger>
  <HoverCard.Content class="w-64">{title}</HoverCard.Content>
</HoverCard.Root>
```
