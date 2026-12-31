---
title: Confirmation
description: Asks for approval before a tool runs.
---

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  let status = $state<'asking' | 'running' | 'approved' | 'denied'>('asking');

  async function approve() {
    status = 'running';
    await new Promise((resolve) => setTimeout(resolve, 1200));
    status = 'approved';
  }

  function replay() {
    status = 'asking';
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Clean up the build folder.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      {#if status === 'asking'}
        <Item.Root variant="segmented">
          <Item.Media variant="icon"><Icon icon={terminalIcon} /></Item.Media>
          <Item.Content class="basis-48">
            <Item.Title>Run rm -rf dist?</Item.Title>
            <Item.Description>The command runs in this project.</Item.Description>
          </Item.Content>
          <Item.Actions class="ms-auto">
            <Button variant="outlined" size="sm" onclick={() => (status = 'denied')}>Deny</Button>
            <Button size="sm" onclick={approve}>Approve</Button>
          </Item.Actions>
        </Item.Root>
      {:else}
        <Trace.Root>
          <Trace.Line status={status === 'running' ? 'running' : undefined}>
            <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
            <Trace.Title>
              {{ running: 'Running', approved: 'Ran', denied: 'Denied' }[status]} rm -rf dist
            </Trace.Title>
          </Trace.Line>
        </Trace.Root>
        {#if status === 'approved'}
          <p>Removed the dist folder.</p>
        {:else if status === 'denied'}
          <p>Okay, I left the dist folder in place.</p>
        {/if}
      {/if}
    </Message.Content>
  </Message.Root>
  {#if status === 'approved' || status === 'denied'}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

The question is an [Item](/docs/components/item) with two buttons. After the answer, the call becomes a [Tool](/docs/ai-elements/tool) line.

## Installation

Add the [Item](/docs/components/item), [Button](/docs/components/button) and [Trace](/docs/components/trace) components. The examples also use [Bubble](/docs/components/bubble) and [Message](/docs/components/message).

## Usage

```svelte
<Item.Root variant="segmented">
  <Item.Media variant="icon">
    <Icon icon={terminalIcon} />
  </Item.Media>
  <Item.Content class="basis-48">
    <Item.Title>Run {command}?</Item.Title>
    <Item.Description>The command runs in this project.</Item.Description>
  </Item.Content>
  <Item.Actions class="ms-auto">
    <Button variant="outlined" size="sm" onclick={deny}>Deny</Button>
    <Button size="sm" onclick={approve}>Approve</Button>
  </Item.Actions>
</Item.Root>
```
