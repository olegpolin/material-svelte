---
title: Reasoning
description: Shows an agent's thinking while it streams.
---

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const reasoning =
    'The deploy log has three phases. Install takes 38s and the build takes 52s, both normal for this project.\n\nImage optimization takes 3m 50s. It runs again on every deploy because its cache key includes the commit hash.';

  let length = $state(reasoning.length);
  const running = $derived(length < reasoning.length);
  let open = $state(true);

  async function replay() {
    open = true;

    for (length = 0; length < reasoning.length; length += 3) {
      await new Promise((resolve) => setTimeout(resolve, 40));
    }

    open = false;
  }
</script>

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
              <Trace.Title>{running ? 'Thinking' : 'Thought for 5s'}</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent class="whitespace-pre-wrap">
            {reasoning.slice(0, length)}
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
      {#if !running}
        <p>
          Image optimization is the bottleneck. Use the image folder as its cache key instead of the
          commit hash, and the deploy should take under two minutes.
        </p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if !running}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

The line opens while the agent thinks and closes when it is done.

## Installation

Add the [Trace](/docs/components/trace) component. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

```svelte
<Trace.Root>
  <Trace.Collapsible bind:open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status={running ? 'running' : undefined}>
        <Trace.Title>{running ? 'Thinking' : 'Thought'}</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent class="whitespace-pre-wrap">{text}</Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Duration

Show how long it took in a `Trace.Description`.

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={checkCircleIcon} />
        </Trace.Icon>
        <Trace.Title>Thought</Trace.Title>
        <Trace.Description>12s</Trace.Description>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent class="whitespace-pre-wrap">
      The build log shows install and compile finish in under a minute. Image optimization takes
      almost four, and it reruns on every deploy because the cache key includes the commit hash.
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```
