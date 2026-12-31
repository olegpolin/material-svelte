---
title: Suggestion
description: A short prompt you can send in one click.
---

```svelte run
<script lang="ts">
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Message from '#lib/components/ui/message/index.js';

  const replies: Record<string, string> = {
    'Add a dark mode toggle':
      'Added a ModeToggle to the site header. It calls setMode from mode-watcher.',
    'Fix the failing build':
      'The build failed on a missing import in +page.svelte. I added it and the build passes.',
    'Write tests for the form':
      'Added four tests for the sign-up form. They cover the empty, invalid and valid states.',
    'Add a loading state': 'Added skeletons to the dashboard. They show while the data loads.',
    'Find unused dependencies':
      'Two packages are not imported anywhere: lodash and moment. Should I remove them?',
  };

  let text = $state('');
  let sent = $state('');

  function send(message: string) {
    sent = message;
    text = '';
  }
</script>

<div class="flex w-full max-w-lg flex-col gap-4">
  {#if sent}
    <Message.Root align="end">
      <Message.Content>
        <Bubble.Root variant="tonal"><Bubble.Content>{sent}</Bubble.Content></Bubble.Root>
      </Message.Content>
    </Message.Root>
    <Message.Root>
      <Message.Content>
        <p>{replies[sent] ?? 'This demo only knows the suggestions. Pick one.'}</p>
      </Message.Content>
    </Message.Root>
  {/if}
  <div
    class="-m-1 flex scroll-fade-x scrollbar-none gap-2 overflow-x-auto overscroll-x-contain p-1"
  >
    {#each Object.keys(replies) as suggestion (suggestion)}
      <Button variant="outlined" size="sm" class="shrink-0" onclick={() => send(suggestion)}>
        {suggestion}
      </Button>
    {/each}
  </div>
  <InputGroup.Root class="rounded-2xl">
    <InputGroup.Textarea
      bind:value={text}
      aria-label="Message"
      placeholder="Ask the agent to change your code"
    />
    <InputGroup.Addon align="block-end">
      <InputGroup.Button
        variant="filled"
        size="icon-sm"
        aria-label="Send"
        class="ms-auto"
        disabled={!text.trim()}
        onclick={() => send(text.trim())}
      >
        <Icon icon={arrowUpwardIcon} />
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</div>
```

## Installation

Add the [Button](/docs/components/button) component. The examples also use [Bubble](/docs/components/bubble), [Input Group](/docs/components/input-group) and [Message](/docs/components/message).

## Usage

```svelte
<div class="flex scroll-fade-x scrollbar-none gap-2 overflow-x-auto">
  {#each suggestions as suggestion (suggestion)}
    <Button variant="outlined" size="sm" class="shrink-0" onclick={() => send(suggestion)}>
      {suggestion}
    </Button>
  {/each}
</div>
```

The row scrolls sideways when the suggestions do not fit, and [scroll-fade-x](/docs/components/scroll-fade) fades the edge that has more to show.
