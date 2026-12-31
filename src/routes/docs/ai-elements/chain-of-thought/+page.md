---
title: Chain of Thought
description: A summary that expands into the steps an agent took.
---

```svelte run
<script lang="ts">
  import arrowOutwardIcon from '@material-symbols/svg-600/rounded/arrow_outward.svg?raw';
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import languageIcon from '@material-symbols/svg-600/rounded/language.svg?raw';
  import type { Snippet } from 'svelte';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const files = ['vite.config.ts', 'scripts/optimize-images.ts'];
  const results = [
    { title: 'Images | svelte.dev', url: 'https://svelte.dev/docs/kit/images' },
    { title: 'Build options | vite.dev', url: 'https://vite.dev/config/build-options' },
  ];

  // How many of the three steps have finished.
  let done = $state(3);
  const running = $derived(done < 3);
  let open = $state(true);

  async function replay() {
    open = true;

    for (done = 0; done < 3; done += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }

    open = false;
  }
</script>

{#snippet step(index: number, active: string, finished: string, content: Snippet)}
  {#if index < done}
    <Trace.Collapsible open={index === 0}>
      <Trace.CollapsibleTrigger>
        <Trace.Line>
          <Trace.Icon><Icon icon={checkCircleIcon} /></Trace.Icon>
          <Trace.Title>{finished}</Trace.Title>
        </Trace.Line>
      </Trace.CollapsibleTrigger>
      <Trace.CollapsibleContent>{@render content()}</Trace.CollapsibleContent>
    </Trace.Collapsible>
  {:else if index === done}
    <Trace.Line status="running">
      <Trace.Icon><Spinner /></Trace.Icon>
      <Trace.Title>{active}</Trace.Title>
    </Trace.Line>
  {/if}
{/snippet}

{#snippet log()}
  <CodeBlock.Root size="sm">
    <CodeBlock.Content wrap code={'install    41s\ncompile    38s\nimages   3m 52s'} />
  </CodeBlock.Root>
{/snippet}

{#snippet links()}
  <Trace.Root>
    {#each results as { title, url } (url)}
      <a href={url} target="_blank" rel="noreferrer">
        <Trace.Line>
          <Trace.Icon><Icon icon={languageIcon} /></Trace.Icon>
          <Trace.Title>{title}<span class="sr-only">(opens in a new tab)</span></Trace.Title>
          <Trace.Icon><Icon icon={arrowOutwardIcon} /></Trace.Icon>
        </Trace.Line>
      </a>
    {/each}
  </Trace.Root>
{/snippet}

{#snippet matches()}
  <div class="flex flex-wrap gap-1.5">
    {#each files as file (file)}
      <Badge variant="tonal" class="font-mono">{file}</Badge>
    {/each}
  </div>
{/snippet}

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Why is the checkout deploy so slow?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        <Trace.Collapsible bind:open>
          <Trace.CollapsibleTrigger>
            <Trace.Line status={running ? 'running' : undefined}>
              <Trace.Icon>
                {#if running}<Spinner />{:else}<Icon icon={checkCircleIcon} />{/if}
              </Trace.Icon>
              <Trace.Title>{running ? 'Researching' : 'Researched in 3 steps'}</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <Trace.Root>
              {@render step(0, 'Reading the build log', 'Read the build log', log)}
              {@render step(1, 'Searching the web', 'Searched the web', links)}
              {@render step(2, 'Searching the code', 'Searched the code', matches)}
            </Trace.Root>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
      {#if !running}
        <p>
          Image optimization takes almost four minutes, because its cache key includes the commit
          hash. Use the image folder as the key instead.
        </p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if !running}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

The summary says what happened, like "Researched in 3 steps". Each step inside it is a line of its own.

## Installation

Add the [Trace](/docs/components/trace), [Code Block](/docs/components/code-block), [Badge](/docs/components/badge) and [Spinner](/docs/components/spinner) components. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

```svelte
<script lang="ts">
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root>
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Title>Researched in 2 steps</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        <Trace.Line>
          <Trace.Title>Read the build log</Trace.Title>
        </Trace.Line>
        <Trace.Line>
          <Trace.Title>Searched the code for cacheKey</Trace.Title>
        </Trace.Line>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Steps

Set the `status` of each `Trace.Line` and write its title in the matching tense.

| Step    | `status`  | Title                  |
| ------- | --------- | ---------------------- |
| Running | `running` | Searching for …        |
| Done    | none      | Searched for …         |
| Failed  | `error`   | Failed to search for … |

Open the summary while the steps run and close it when the reply starts.
