---
title: Bubble
description: Displays conversational content in a message bubble. Supports variants, alignment, grouping, reactions, and collapsible content.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Bubble.Root align="end">
    <Bubble.Content>Hey there! what's up?</Bubble.Content>
  </Bubble.Root>
  <Bubble.Group>
    <Bubble.Root variant="surface">
      <Bubble.Content>Hey! Want to see chat bubbles?</Bubble.Content>
    </Bubble.Root>
    <Bubble.Root variant="surface">
      <Bubble.Content>
        I can group messages, switch sides, and keep the whole thread easy to scan.
      </Bubble.Content>
      <Bubble.Reactions role="img" aria-label="Reaction: thumbs up">
        <span>👍</span>
      </Bubble.Reactions>
    </Bubble.Root>
  </Bubble.Group>
  <Bubble.Root align="end">
    <Bubble.Content>Sure. Hit me with your best demo.</Bubble.Content>
  </Bubble.Root>
  <Bubble.Root variant="surface">
    <Bubble.Content>
      Yes. You are reading a demo that is demoing itself. Very meta. Very on-brand.
    </Bubble.Content>
    <Bubble.Reactions role="img" aria-label="Reactions: thumbs up, fire, eyes, and 2 more">
      <span>👍</span>
      <span>🔥</span>
      <span>👀</span>
      <span>+2</span>
    </Bubble.Reactions>
  </Bubble.Root>
</div>
```

A bubble is only the message surface. Put avatars, names, times and actions in [Message](/docs/components/message).

## Installation

<InstallCommand name="bubble" />

## Usage

```svelte
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
</script>

<Bubble.Root>
  <Bubble.Content>I checked the report and fixed the totals.</Bubble.Content>
  <Bubble.Reactions>
    <span>👍</span>
  </Bubble.Reactions>
</Bubble.Root>
```

## Variant

Set `variant` to `filled` (default), `tonal`, `surface`, `outlined`, `text` or `error`. A bubble is as wide as its content, up to 80% of the row. A `text` bubble can use the whole row.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Bubble.Root align="end">
    <Bubble.Content>Filled has the most emphasis. Use it for your own messages.</Bubble.Content>
  </Bubble.Root>
  <Bubble.Root variant="surface">
    <Bubble.Content>Surface is for the messages you receive.</Bubble.Content>
    <Bubble.Reactions role="img" aria-label="Reaction: thumbs up">
      <span>👍</span>
    </Bubble.Reactions>
  </Bubble.Root>
  <Bubble.Root variant="tonal" align="end">
    <Bubble.Content>Tonal is a softer version of filled.</Bubble.Content>
  </Bubble.Root>
  <Bubble.Root variant="outlined">
    <Bubble.Content>Outlined has a border and no container color.</Bubble.Content>
  </Bubble.Root>
  <Bubble.Root variant="error" align="end">
    <Bubble.Content>Error is for a message that was not sent.</Bubble.Content>
  </Bubble.Root>
  <Bubble.Root variant="text">
    <Bubble.Content>
      Text has no container and takes the full width. It is made for long replies from an assistant,
      with paragraphs, lists and code.
    </Bubble.Content>
  </Bubble.Root>
</div>
```

## Alignment

Set `align="end"` for your own messages. Inside a `Message.Root` with `align="end"`, the bubble follows the message.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Bubble.Root variant="surface">
    <Bubble.Content>
      This bubble is aligned to the start. This is the default alignment.
    </Bubble.Content>
  </Bubble.Root>
  <Bubble.Root align="end">
    <Bubble.Content>This bubble is aligned to the end. Use this for user messages.</Bubble.Content>
  </Bubble.Root>
</div>
```

## Group

Wrap bubbles from the same sender in `Bubble.Group`. The corners between them become smaller.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Bubble.Root variant="surface">
    <Bubble.Content>Can you tell me what's the issue?</Bubble.Content>
  </Bubble.Root>
  <Bubble.Group>
    <Bubble.Root align="end">
      <Bubble.Content>You tell me!</Bubble.Content>
    </Bubble.Root>
    <Bubble.Root align="end">
      <Bubble.Content>It worked yesterday. You broke it!</Bubble.Content>
    </Bubble.Root>
    <Bubble.Root align="end">
      <Bubble.Content>Find the bug and fix it.</Bubble.Content>
      <Bubble.Reactions role="img" aria-label="Reactions: eyes" align="start">
        <span>👀</span>
      </Bubble.Reactions>
    </Bubble.Root>
  </Bubble.Group>
  <Bubble.Root variant="surface">
    <Bubble.Content>
      Want me to diff yesterday's you against today's you? It's a bit embarrassing.
    </Bubble.Content>
  </Bubble.Root>
</div>
```

## Links and buttons

Use the `child` snippet on `Bubble.Content` to render a link or a button.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Bubble.Root variant="surface">
    <Bubble.Content>How can I help you today?</Bubble.Content>
  </Bubble.Root>
  <Bubble.Group>
    <Bubble.Root variant="tonal" align="end">
      <Bubble.Content>
        {#snippet child({ props })}
          <button {...props} onclick={() => toast('You clicked forgot password')}>
            I forgot my password
          </button>
        {/snippet}
      </Bubble.Content>
    </Bubble.Root>
    <Bubble.Root variant="tonal" align="end">
      <Bubble.Content>
        {#snippet child({ props })}
          <button {...props} onclick={() => toast('You clicked help with subscription')}>
            I need help with my subscription
          </button>
        {/snippet}
      </Bubble.Content>
    </Bubble.Root>
    <Bubble.Root variant="tonal" align="end">
      <Bubble.Content>
        {#snippet child({ props })}
          <button {...props} onclick={() => toast('You clicked something else. Talk to a human.')}>
            Something else. Talk to a human.
          </button>
        {/snippet}
      </Bubble.Content>
    </Bubble.Root>
  </Bubble.Group>
</div>
```

## Reactions

`Bubble.Reactions` sits on the edge of the bubble. Set `side` and `align` to move it. Leave space between the rows, because reactions overlap the edge.

```svelte run
<script lang="ts">
  import { toast } from 'svelte-sonner';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-12">
  <Bubble.Root variant="tonal" align="end">
    <Bubble.Content>I don't need tests, I know my code works.</Bubble.Content>
    <Bubble.Reactions align="start" role="img" aria-label="Reactions: thumbs up, surprised">
      <span>👍</span>
      <span>😮</span>
    </Bubble.Reactions>
  </Bubble.Root>
  <Bubble.Root variant="surface">
    <Bubble.Content>
      Bold. Fine I'll add some tests. I'll let you know when they're done.
    </Bubble.Content>
    <Bubble.Reactions role="img" aria-label="Reactions: eyes, rocket, and 2 more">
      <span>👀</span>
      <span>🚀</span>
      <span>+2</span>
    </Bubble.Reactions>
  </Bubble.Root>
  <Bubble.Root variant="filled" align="end">
    <Bubble.Content>Tests passed on the first try. All 142 of them. Looking good!</Bubble.Content>
    <Bubble.Reactions
      side="top"
      align="start"
      role="img"
      aria-label="Reactions: party popper, clapping hands"
    >
      <span>🎉</span>
      <span>👏</span>
    </Bubble.Reactions>
  </Bubble.Root>
  <Bubble.Root variant="error">
    <Bubble.Content>Are you sure I can run this command?</Bubble.Content>
    <Bubble.Reactions>
      <Button
        variant="text"
        size="xs"
        onclick={() => toast.success('You clicked yes, running command...')}
      >
        Yes, run it
      </Button>
    </Bubble.Reactions>
  </Bubble.Root>
</div>
```

## Collapsible

Use a [Collapsible](/docs/components/collapsible) to shorten a long message.

```svelte run
<script lang="ts">
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const text = `The accessibility review found two focus states that were visually too subtle in dark mode.

I checked the dialog, menu, and drawer paths because each one renders focusable controls inside a layered surface.

The dialog and drawer are fine. The menu needs the hover and focus tokens split so keyboard focus stays visible when the pointer is not involved.

I also recommend keeping the change in the style file instead of the primitive so the other themes can choose their own focus treatment later.`;

  const previewLength = 180;
  const isLong = text.length > previewLength;
  const preview = `${text.slice(0, previewLength)}...`;

  let open = $state(false);
</script>

<div class="flex w-full max-w-sm flex-col gap-8">
  <Bubble.Root variant="surface">
    <Bubble.Content>How can I help you today?</Bubble.Content>
  </Bubble.Root>

  <Bubble.Root variant="tonal" align="end">
    <Bubble.Content class="whitespace-pre-line">
      <Collapsible.Root bind:open>
        <div>{open || !isLong ? text : preview}</div>
        {#if isLong}
          <Collapsible.Trigger>
            {#snippet child({ props })}
              <Button variant="text" class="gap-1 p-0 text-on-surface-variant" {...props}>
                {open ? 'Show less' : 'Show more'}
                <Icon
                  icon={keyboardArrowDownIcon}
                  data-icon="inline-end"
                  class="group-data-open/button:rotate-180"
                />
              </Button>
            {/snippet}
          </Collapsible.Trigger>
        {/if}
      </Collapsible.Root>
    </Bubble.Content>
  </Bubble.Root>
</div>
```

## Tooltip

Use a [Tooltip](/docs/components/tooltip) for details, such as when a message was read.

```svelte run
<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
  <Bubble.Root variant="surface">
    <Bubble.Content>Did you remove the stale route?</Bubble.Content>
  </Bubble.Root>
  <Bubble.Root align="end">
    <Bubble.Content>Yes, removed it from the registry.</Bubble.Content>
    <Bubble.Reactions class="p-0">
      <Tooltip.Provider>
        <Tooltip.Root>
          <Tooltip.Trigger>
            {#snippet child({ props })}
              <Button variant="text" size="icon-xs" aria-label="Read" {...props}>
                <Icon icon={checkIcon} />
              </Button>
            {/snippet}
          </Tooltip.Trigger>
          <Tooltip.Content>Read on Jan 5, 2026 at 4:32 PM</Tooltip.Content>
        </Tooltip.Root>
      </Tooltip.Provider>
    </Bubble.Reactions>
  </Bubble.Root>
</div>
```

## Popover

Use a [Popover](/docs/components/popover) for more information, such as why a message failed.

```svelte run
<script lang="ts">
  import infoIcon from '@material-symbols/svg-600/rounded/info.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
  <Bubble.Root align="end">
    <Bubble.Content>Run the build script.</Bubble.Content>
  </Bubble.Root>
  <Bubble.Root variant="error">
    <Bubble.Content>Failed to run the command.</Bubble.Content>
    <Bubble.Reactions>
      <Popover.Root>
        <Popover.Trigger>
          {#snippet child({ props })}
            <Button
              variant="text"
              size="icon-xs"
              aria-label="Show error details"
              class="aria-expanded:text-error"
              {...props}
            >
              <Icon icon={infoIcon} />
            </Button>
          {/snippet}
        </Popover.Trigger>
        <Popover.Content>
          <Popover.Header>
            <Popover.Title class="type-body-md">Command failed with exit code 1</Popover.Title>
            <Popover.Description class="type-body-md">
              ENOENT: no such file or directory, open pnpm-lock.yaml
            </Popover.Description>
          </Popover.Header>
        </Popover.Content>
      </Popover.Root>
    </Bubble.Reactions>
  </Bubble.Root>
</div>
```

## Accessibility

- A screen reader reads each emoji on its own. Set `role="img"` and an `aria-label` on `Bubble.Reactions`, such as "Reactions: thumbs up, fire and 8 more". If the reactions are buttons, label each button instead.
- Render a bubble you can click as a real `<button>` or `<a>` with the `child` snippet.
- Do not rely on color alone. Say what went wrong in the text of an `error` bubble.
