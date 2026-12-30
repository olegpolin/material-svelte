---
title: Sources
description: The links an agent used for a reply.
---

```svelte run
<script lang="ts">
  import arrowOutwardIcon from '@material-symbols/svg-600/rounded/arrow_outward.svg?raw';
  import languageIcon from '@material-symbols/svg-600/rounded/language.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const sources = [
    {
      title: 'Creating a project | svelte.dev',
      url: 'https://svelte.dev/docs/kit/creating-a-project',
    },
    { title: 'sv create | svelte.dev', url: 'https://svelte.dev/docs/cli/sv-create' },
    { title: 'pnpm dlx | pnpm.io', url: 'https://pnpm.io/cli/dlx' },
  ];

  const reply =
    'Run pnpm dlx sv create and follow the prompts. It creates the project and installs the dependencies.';

  let length = $state(reply.length);
  const running = $derived(length < reply.length);

  async function replay() {
    for (length = 0; length < reply.length; length += 2) {
      await new Promise((resolve) => setTimeout(resolve, 30));
    }
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>How do I start a SvelteKit project with pnpm?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <p>{reply.slice(0, length)}</p>
      {#if !running}
        <Trace.Root>
          <Trace.Collapsible open>
            <Trace.CollapsibleTrigger>
              <Trace.Line>
                <Trace.Icon><Icon icon={languageIcon} /></Trace.Icon>
                <Trace.Title>Used {sources.length} sources</Trace.Title>
              </Trace.Line>
            </Trace.CollapsibleTrigger>
            <Trace.CollapsibleContent>
              <Trace.Root>
                {#each sources as { title, url } (url)}
                  <a href={url} target="_blank" rel="noreferrer">
                    <Trace.Line>
                      <Trace.Title>
                        {title}<span class="sr-only">(opens in a new tab)</span>
                      </Trace.Title>
                      <Trace.Icon><Icon icon={arrowOutwardIcon} /></Trace.Icon>
                    </Trace.Line>
                  </a>
                {/each}
              </Trace.Root>
            </Trace.CollapsibleContent>
          </Trace.Collapsible>
        </Trace.Root>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if !running}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

To show a source inside a sentence, use an [Inline Citation](/docs/ai-elements/inline-citation).

## Installation

Add the [Trace](/docs/components/trace) component. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

Wrap each line in a link. Tell screen readers that it opens in a new tab.

```svelte
<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Title>Used {sources.length} sources</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each sources as { title, url } (url)}
          <a href={url} target="_blank" rel="noreferrer">
            <Trace.Line>
              <Trace.Title>{title}<span class="sr-only">(opens in a new tab)</span></Trace.Title>
            </Trace.Line>
          </a>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```
