---
title: Message
description: One turn of a conversation, with its actions.
---

```svelte run
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import contentCopyIcon from '@material-symbols/svg-600/rounded/content_copy.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import thumbDownFillIcon from '@material-symbols/svg-600/rounded/thumb_down-fill.svg?raw';
  import thumbDownIcon from '@material-symbols/svg-600/rounded/thumb_down.svg?raw';
  import thumbUpFillIcon from '@material-symbols/svg-600/rounded/thumb_up-fill.svg?raw';
  import thumbUpIcon from '@material-symbols/svg-600/rounded/thumb_up.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';

  const command = 'npx shadcn-svelte@latest add dialog';

  let copied = $state(false);
  let feedback = $state<'good' | 'bad'>();

  async function copy() {
    await navigator.clipboard.writeText(command);
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }
</script>

{#snippet action(label: string, icon: string, onclick?: () => void, pressed?: boolean)}
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <Button
          {...props}
          variant="text"
          size="icon-sm"
          aria-label={label}
          aria-pressed={pressed}
          {onclick}
        >
          <Icon {icon} />
        </Button>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content>{label}</Tooltip.Content>
  </Tooltip.Root>
{/snippet}

<Tooltip.Provider>
  <div class="flex w-full max-w-md flex-col gap-8">
    <Message.Root align="end">
      <Message.Content>
        <Bubble.Root variant="tonal">
          <Bubble.Content>
            How do I add a settings dialog? It should open from the header.
          </Bubble.Content>
        </Bubble.Root>
        <Message.Footer>
          {@render action('Copy', contentCopyIcon)}
          {@render action('Edit', editIcon)}
        </Message.Footer>
      </Message.Content>
    </Message.Root>
    <Message.Root>
      <Message.Content class="gap-3">
        <p>Install Dialog, then open it from the gear button in the header.</p>
        <CodeBlock.Root><CodeBlock.Content wrap code={command} /></CodeBlock.Root>
        <p>
          Put the settings form in the dialog content. Focus moves into the dialog when it opens,
          and Escape closes it.
        </p>
        <Message.Footer class="-ms-2 px-0">
          {@render action(copied ? 'Copied' : 'Copy', copied ? checkIcon : contentCopyIcon, copy)}
          {@render action(
            'Good response',
            feedback === 'good' ? thumbUpFillIcon : thumbUpIcon,
            () => (feedback = feedback === 'good' ? undefined : 'good'),
            feedback === 'good',
          )}
          {@render action(
            'Bad response',
            feedback === 'bad' ? thumbDownFillIcon : thumbDownIcon,
            () => (feedback = feedback === 'bad' ? undefined : 'bad'),
            feedback === 'bad',
          )}
          {@render action('Retry', refreshIcon)}
        </Message.Footer>
      </Message.Content>
    </Message.Root>
  </div>
</Tooltip.Provider>
```

Your own text is a [Bubble](/docs/components/bubble) on the end side. The reply has no bubble, so it can use the full width. Put several turns in a [Chat](/docs/ai-elements/chat).

## Installation

Add the [Message](/docs/components/message), [Bubble](/docs/components/bubble), [Code Block](/docs/components/code-block), [Button](/docs/components/button) and [Tooltip](/docs/components/tooltip) components.

## Usage

```svelte
<Message.Root align="end">
  <Message.Content>
    <Bubble.Root variant="tonal">
      <Bubble.Content>How do I add a settings dialog?</Bubble.Content>
    </Bubble.Root>
  </Message.Content>
</Message.Root>
<Message.Root>
  <Message.Content>
    <p>Install Dialog, then open it from the gear button.</p>
    <Message.Footer>
      <Button variant="text" size="icon-sm" aria-label="Copy">
        <Icon icon={contentCopyIcon} />
      </Button>
    </Message.Footer>
  </Message.Content>
</Message.Root>
```

## Actions

Put the actions in `Message.Footer`. Give each icon button a tooltip, and set `aria-pressed` on buttons that stay on, such as Good response.

## Markdown

To render a reply that contains code, see [Code Block](/docs/components/code-block#markdown).
