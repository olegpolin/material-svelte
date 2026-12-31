---
title: Checkpoint
description: A point in the conversation you can return to.
---

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
  import * as Message from '#lib/components/ui/message/index.js';

  const messages = [
    { role: 'user', text: 'Rename the button component to action.' },
    {
      role: 'assistant',
      text: 'Renamed Button to Action in button.svelte.',
      checkpoint: 'Button renamed',
    },
    { role: 'user', text: 'Update the docs to match.' },
    { role: 'assistant', text: 'Updated the Button page to say Action.' },
  ];

  // How many messages the conversation has.
  let count = $state(messages.length);

  async function next() {
    count += 1;
    await new Promise((resolve) => setTimeout(resolve, 800));
    count += 1;
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  {#each messages.slice(0, count) as { role, text, checkpoint }, index (index)}
    {#if role === 'user'}
      <Message.Root align="end">
        <Message.Content>
          <Bubble.Root variant="tonal"><Bubble.Content>{text}</Bubble.Content></Bubble.Root>
        </Message.Content>
      </Message.Root>
    {:else}
      <Message.Root>
        <Message.Content><p>{text}</p></Message.Content>
      </Message.Root>
    {/if}
    {#if checkpoint}
      <Marker.Root variant="separator">
        <Marker.Content class="inline-flex items-center gap-2">
          {checkpoint}
          {#if index < count - 1}
            <Button
              variant="outlined"
              size="xs"
              aria-label="Restore to {checkpoint}"
              onclick={() => (count = index + 1)}
            >
              Restore
            </Button>
          {/if}
        </Marker.Content>
      </Marker.Root>
    {/if}
  {/each}
  {#if count === 2}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={next}>Continue</Button>
  {/if}
</div>
```

A checkpoint is a [Marker](/docs/components/marker) after a turn. Restore keeps that turn and removes every message after it.

## Installation

Add the [Marker](/docs/components/marker) and [Button](/docs/components/button) components. The examples also use [Bubble](/docs/components/bubble) and [Message](/docs/components/message).

## Usage

```svelte
<Marker.Root variant="separator">
  <Marker.Content class="inline-flex items-center gap-2">
    Button renamed
    <Button variant="outlined" size="xs" onclick={() => (messages = messages.slice(0, index + 1))}>
      Restore
    </Button>
  </Marker.Content>
</Marker.Root>
```
