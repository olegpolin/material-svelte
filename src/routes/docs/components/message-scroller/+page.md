---
title: Message Scroller
description: A chat scroll container that anchors turns, opens saved transcripts, follows streamed responses, loads history without jumping, and jumps to any message.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import chatBubbleIcon from '@material-symbols/svg-600/rounded/chat_bubble.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  // Each turn is a question and the reply to it.
  const turns = [
    [
      'The whole thread jumps around each time a reply streams in. How do I stop that?',
      'Wrap the list in a message scroller and turn on auto scroll. The view stays at the end while the reply grows, so the newest text is always in sight.\n\nIt only follows while the reader is at the end. When they scroll up to read something, it stops and keeps their place.',
    ],
    [
      'And when someone sends a new message?',
      'Set scrollAnchor on that message. It settles near the top of the view and the reply fills the space below it.\n\nA small part of the previous reply stays visible above it, so the reader keeps the context.',
    ],
    [
      'How do they get back to the newest message?',
      'A button appears at the bottom as soon as there is something below the view. One tap scrolls to the end and starts following again.',
    ],
  ];

  type ChatMessage = { id: number; role: 'user' | 'assistant'; text: string };

  let messages = $state<ChatMessage[]>([]);
  let busy = $state(false);
  const next = $derived(turns[messages.length / 2]);

  async function send() {
    const [question, reply] = next;
    const id = messages.length;

    busy = true;
    messages.push(
      { id, role: 'user', text: question },
      { id: id + 1, role: 'assistant', text: '' },
    );

    for (const word of reply.split(/(?<= )/)) {
      await new Promise((resolve) => setTimeout(resolve, 40));
      messages[id + 1].text += word;
    }

    busy = false;
  }
</script>

<MessageScroller.Provider>
  <Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b pb-(--card-spacing)">
      <Card.Title>New chat</Card.Title>
      <Card.Description>Press send to add the next message</Card.Description>
      <Card.Action>
        <Button
          variant="text"
          size="icon-sm"
          aria-label="Reset"
          disabled={busy || messages.length === 0}
          onclick={() => (messages = [])}
        >
          <Icon icon={refreshIcon} />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      {#if messages.length === 0}
        <Empty.Root class="h-full">
          <Empty.Header>
            <Empty.Media variant="icon">
              <Icon icon={chatBubbleIcon} />
            </Empty.Media>
            <Empty.Title>Hello, Ada</Empty.Title>
            <Empty.Description>What are we working on today?</Empty.Description>
          </Empty.Header>
        </Empty.Root>
      {:else}
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content aria-busy={busy} class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item
                  messageId={`${message.id}`}
                  scrollAnchor={message.role === 'user'}
                >
                  <Message.Root
                    align={message.role === 'user' ? 'end' : 'start'}
                    class="animate-in fade-in slide-in-from-bottom-2"
                  >
                    <Message.Content>
                      <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                        <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      {/if}
    </Card.Content>
    <Card.Footer class="py-(--card-spacing)">
      <InputGroup.Root class="rounded-2xl">
        <InputGroup.Textarea
          readonly
          aria-label="Message"
          value={next?.[0] ?? 'No messages left'}
        />
        <InputGroup.Addon align="block-end">
          <InputGroup.Button
            variant="filled"
            size="icon-sm"
            aria-label="Send"
            class="ms-auto"
            disabled={!next || busy}
            onclick={send}
          >
            <Icon icon={arrowUpwardIcon} />
          </InputGroup.Button>
        </InputGroup.Addon>
      </InputGroup.Root>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

## Installation

<InstallCommand name="message-scroller" />

## Usage

Give the parent a height, and wrap each message in an `Item` with a `messageId`.

```svelte
<script lang="ts">
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
</script>

<MessageScroller.Provider>
  <MessageScroller.Root>
    <MessageScroller.Viewport>
      <MessageScroller.Content>
        {#each messages as message (message.id)}
          <MessageScroller.Item messageId={message.id} scrollAnchor={message.role === 'user'}>
            <!-- Message -->
          </MessageScroller.Item>
        {/each}
      </MessageScroller.Content>
    </MessageScroller.Viewport>
    <MessageScroller.Button />
  </MessageScroller.Root>
</MessageScroller.Provider>
```

- `Provider` holds the scroll state. It has the props `autoScroll`, `defaultScrollPosition`, `scrollMargin`, `scrollPreviousItemPeek` and `scrollEdgeThreshold`.
- `Content` has `role="log"`, so screen readers announce new messages. Set `aria-busy` while a reply streams.
- `Button` appears when there is more to see. Set `direction="start"` for a button that scrolls to the top.

## Anchoring

A new item with `scrollAnchor` settles near the top of the view, and the reply fills the space below it.

```svelte run
<script lang="ts">
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import chatBubbleIcon from '@material-symbols/svg-600/rounded/chat_bubble.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';

  const script = [
    { role: 'user', text: 'What happens when my message is the anchor?' },
    {
      role: 'assistant',
      text: 'It settles near the top of the view, and the reply fills the space below it.',
    },
    { role: 'user', text: 'And when the reply is the anchor?' },
    {
      role: 'assistant',
      text: 'Then each reply moves to the top. Use it when the answer is what people should land on.',
    },
    { role: 'user', text: 'Can I change it at any time?' },
    { role: 'assistant', text: 'Yes. The next message with the chosen role becomes the anchor.' },
  ].map((message, id) => ({ ...message, id }));

  let anchor = $state('user');
  let count = $state(0);
  const messages = $derived(script.slice(0, count));
</script>

<Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
  <Card.Header class="border-b pb-(--card-spacing)">
    <Card.Title>Anchoring</Card.Title>
    <Card.Description>Choose which messages settle near the top</Card.Description>
    <Card.Action>
      <Button
        variant="text"
        size="icon-sm"
        aria-label="Reset"
        disabled={count === 0}
        onclick={() => (count = 0)}
      >
        <Icon icon={refreshIcon} />
      </Button>
    </Card.Action>
  </Card.Header>
  <Card.Content class="min-h-0 flex-1 p-0">
    {#if messages.length === 0}
      <Empty.Root class="h-full">
        <Empty.Header>
          <Empty.Media variant="icon">
            <Icon icon={chatBubbleIcon} />
          </Empty.Media>
          <Empty.Title>No messages yet</Empty.Title>
          <Empty.Description>Send the first message to see it anchor.</Empty.Description>
        </Empty.Header>
      </Empty.Root>
    {:else}
      <MessageScroller.Provider>
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item
                  messageId={`${message.id}`}
                  scrollAnchor={message.role === anchor}
                >
                  <Message.Root
                    align={message.role === 'user' ? 'end' : 'start'}
                    class="animate-in fade-in slide-in-from-bottom-2"
                  >
                    <Message.Content>
                      <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                        <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      </MessageScroller.Provider>
    {/if}
  </Card.Content>
  <Card.Footer class="border-t py-(--card-spacing)">
    <ToggleGroup.Root
      type="single"
      size="sm"
      aria-label="Anchor"
      bind:value={
        () => anchor,
        (value) => {
          if (!value) return;
          anchor = value;
          count = 0;
        }
      }
    >
      <ToggleGroup.Item value="user">User</ToggleGroup.Item>
      <ToggleGroup.Item value="assistant">Assistant</ToggleGroup.Item>
    </ToggleGroup.Root>
    <Button
      size="icon-sm"
      aria-label="Send"
      class="ms-auto"
      disabled={count === script.length}
      onclick={() => (count += 1)}
    >
      <Icon icon={arrowUpwardIcon} />
    </Button>
  </Card.Footer>
</Card.Root>
```

## Group chat

Any item can be the anchor. Here it is a [Marker](/docs/components/marker).

```svelte run
<script lang="ts">
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Marker from '#lib/components/ui/marker/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  const items = [
    { id: '1', sender: 'You', text: '@Mary, can you check the numbers in the draft?' },
    {
      id: '2',
      sender: 'Mary',
      text: 'They match the report. @Ravi has the latest forecast, so ask him too.',
    },
    { id: '3', sender: 'You', text: 'Good idea, adding Ravi now.', anchor: true },
    { id: '4', event: 'Ravi joined the chat', anchor: true },
    {
      id: '5',
      sender: 'Ravi',
      text: 'Hi both! The forecast is up 4% since Monday. I will send the new sheet today.',
    },
  ];

  let count = $state(3);
</script>

<MessageScroller.Provider>
  <Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b pb-(--card-spacing)">
      <Card.Title>Group chat</Card.Title>
      <Card.Description>The marker is the anchor when someone joins</Card.Description>
      <Card.Action>
        <Button
          variant="text"
          size="icon-sm"
          aria-label="Reset"
          disabled={count === 3}
          onclick={() => (count = 3)}
        >
          <Icon icon={refreshIcon} />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each items.slice(0, count) as item (item.id)}
              <MessageScroller.Item messageId={item.id} scrollAnchor={item.anchor}>
                {#if item.event}
                  <Marker.Root variant="separator">
                    <Marker.Content>{item.event}</Marker.Content>
                  </Marker.Root>
                {:else}
                  {const own = $derived(item.sender === 'You')}
                  <Message.Root align={own ? 'end' : 'start'}>
                    <Message.Content>
                      {#if !own}
                        <Message.Header>{item.sender}</Message.Header>
                      {/if}
                      <Bubble.Root variant={own ? 'filled' : 'surface'}>
                        <Bubble.Content>{item.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                {/if}
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
    <Card.Footer class="border-t py-(--card-spacing)">
      <Button
        variant="tonal"
        class="w-full"
        disabled={count === items.length}
        onclick={() => (count += 1)}
      >
        {count === 3 ? 'Add Ravi' : 'Send a message as Ravi'}
      </Button>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

## Previous context

`scrollPreviousItemPeek` sets how much of the previous message stays visible above the anchor.

```svelte run
<script lang="ts">
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';

  // Each turn is a question and the reply to it.
  const turns = [
    [
      'The whole thread jumps around each time a reply streams in. How do I stop that?',
      'Wrap the list in a message scroller and turn on auto scroll. The view stays at the end while the reply grows, so the newest text is always in sight.\n\nIt only follows while the reader is at the end. When they scroll up to read something, it stops and keeps their place.',
    ],
    [
      'And when someone sends a new message?',
      'Set scrollAnchor on that message. It settles near the top of the view and the reply fills the space below it.\n\nA small part of the previous reply stays visible above it, so the reader keeps the context.',
    ],
    [
      'How do they get back to the newest message?',
      'A button appears at the bottom as soon as there is something below the view. One tap scrolls to the end and starts following again.',
    ],
  ];

  type ChatMessage = { id: number; role: 'user' | 'assistant'; text: string };

  const initialMessages: ChatMessage[] = turns.slice(0, 1).flatMap(([question, reply], index) => [
    { id: index * 2, role: 'user', text: question },
    { id: index * 2 + 1, role: 'assistant', text: reply },
  ]);

  let messages = $state(initialMessages);
  let busy = $state(false);
  const next = $derived(turns[messages.length / 2]);

  async function send() {
    const [question, reply] = next;
    const id = messages.length;

    busy = true;
    messages.push(
      { id, role: 'user', text: question },
      { id: id + 1, role: 'assistant', text: '' },
    );

    for (const word of reply.split(/(?<= )/)) {
      await new Promise((resolve) => setTimeout(resolve, 40));
      messages[id + 1].text += word;
    }

    busy = false;
  }

  let peek = $state(64);
</script>

<MessageScroller.Provider scrollMargin={24} scrollPreviousItemPeek={peek}>
  <Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b pb-(--card-spacing)">
      <Card.Title>Previous context</Card.Title>
      <Card.Description>Change how much of the last reply stays in view</Card.Description>
      <Card.Action>
        <Button
          variant="text"
          size="icon-sm"
          aria-label="Reset"
          disabled={busy || messages.length <= 2}
          onclick={() => (messages = initialMessages)}
        >
          <Icon icon={refreshIcon} />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content aria-busy={busy} class="p-(--card-spacing)">
            {#each messages as message (message.id)}
              <MessageScroller.Item
                messageId={`${message.id}`}
                scrollAnchor={message.role === 'user'}
              >
                <Message.Root
                  align={message.role === 'user' ? 'end' : 'start'}
                  class="animate-in fade-in slide-in-from-bottom-2"
                >
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                      <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
    <Card.Footer class="py-(--card-spacing)">
      <InputGroup.Root class="rounded-2xl">
        <InputGroup.Textarea
          readonly
          aria-label="Message"
          value={next?.[0] ?? 'No messages left'}
        />
        <InputGroup.Addon align="block-end">
          <Slider
            type="single"
            size="xs"
            aria-label="Previous context"
            class="w-32"
            bind:value={peek}
            min={64}
            max={128}
            disabled={busy}
          />
          <span class="tabular-nums">{peek}px</span>
          <InputGroup.Button
            variant="filled"
            size="icon-sm"
            aria-label="Send"
            class="ms-auto"
            disabled={!next || busy}
            onclick={send}
          >
            <Icon icon={arrowUpwardIcon} />
          </InputGroup.Button>
        </InputGroup.Addon>
      </InputGroup.Root>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

## Streaming

Set `autoScroll` to follow a reply while it grows. It stops when the reader scrolls up.

```svelte run
<script lang="ts">
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import chatBubbleIcon from '@material-symbols/svg-600/rounded/chat_bubble.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  // Each turn is a question and the reply to it.
  const turns = [
    [
      'The whole thread jumps around each time a reply streams in. How do I stop that?',
      'Wrap the list in a message scroller and turn on auto scroll. The view stays at the end while the reply grows, so the newest text is always in sight.\n\nIt only follows while the reader is at the end. When they scroll up to read something, it stops and keeps their place.',
    ],
    [
      'And when someone sends a new message?',
      'Set scrollAnchor on that message. It settles near the top of the view and the reply fills the space below it.\n\nA small part of the previous reply stays visible above it, so the reader keeps the context.',
    ],
    [
      'How do they get back to the newest message?',
      'A button appears at the bottom as soon as there is something below the view. One tap scrolls to the end and starts following again.',
    ],
  ];

  type ChatMessage = { id: number; role: 'user' | 'assistant'; text: string };

  let messages = $state<ChatMessage[]>([]);
  let busy = $state(false);
  const next = $derived(turns[messages.length / 2]);

  async function send() {
    const [question, reply] = next;
    const id = messages.length;

    busy = true;
    messages.push(
      { id, role: 'user', text: question },
      { id: id + 1, role: 'assistant', text: '' },
    );

    for (const word of reply.split(/(?<= )/)) {
      await new Promise((resolve) => setTimeout(resolve, 40));
      messages[id + 1].text += word;
    }

    busy = false;
  }
</script>

<MessageScroller.Provider autoScroll>
  <Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b pb-(--card-spacing)">
      <Card.Title>Streaming</Card.Title>
      <Card.Description>The view follows the reply while you are at the end</Card.Description>
      <Card.Action>
        <Button
          variant="text"
          size="icon-sm"
          aria-label="Reset"
          disabled={busy || messages.length === 0}
          onclick={() => (messages = [])}
        >
          <Icon icon={refreshIcon} />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      {#if messages.length === 0}
        <Empty.Root class="h-full">
          <Empty.Header>
            <Empty.Media variant="icon">
              <Icon icon={chatBubbleIcon} />
            </Empty.Media>
            <Empty.Title>Ready to stream</Empty.Title>
            <Empty.Description>Press send to stream a reply.</Empty.Description>
          </Empty.Header>
        </Empty.Root>
      {:else}
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content aria-busy={busy} class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item
                  messageId={`${message.id}`}
                  scrollAnchor={message.role === 'user'}
                >
                  <Message.Root
                    align={message.role === 'user' ? 'end' : 'start'}
                    class="animate-in fade-in slide-in-from-bottom-2"
                  >
                    <Message.Content>
                      <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                        <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      {/if}
    </Card.Content>
    <Card.Footer class="py-(--card-spacing)">
      <InputGroup.Root class="rounded-2xl">
        <InputGroup.Textarea
          readonly
          aria-label="Message"
          value={next?.[0] ?? 'No messages left'}
        />
        <InputGroup.Addon align="block-end">
          <InputGroup.Button
            variant="filled"
            size="icon-sm"
            aria-label="Send"
            class="ms-auto"
            disabled={!next || busy}
            onclick={send}
          >
            <Icon icon={arrowUpwardIcon} />
          </InputGroup.Button>
        </InputGroup.Addon>
      </InputGroup.Root>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

## Opening position

Set `defaultScrollPosition` to `start`, `end` (default) or `last-anchor`.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as Tabs from '#lib/components/ui/tabs/index.js';

  const positions = ['start', 'last-anchor', 'end'] as const;

  const messages = [
    { id: 1, role: 'user', text: 'How did sign-ups do last week?' },
    {
      id: 2,
      role: 'assistant',
      text: 'New workspaces rose 8%, but first invites only rose 2%.\n\nMost of the growth came from templates. Teams that start from a template create their first project on the same day.\n\nBlank workspaces take about three days to get there.',
    },
    { id: 3, role: 'user', text: 'What should we look at next?' },
    {
      id: 4,
      role: 'assistant',
      text: 'Start with the invite step. Teams create a workspace but wait before they add people.\n\n1. Compare invites by team size.\n2. Check whether people who skip invites come back within a day.\n3. Review the text on the empty project screen.\n4. Split the numbers by template.\n\nIf the pattern holds, make sharing useful earlier instead of asking for invites more often.',
    },
  ];

  let position = $state<(typeof positions)[number]>('last-anchor');
</script>

<Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
  <Card.Header class="border-b pb-(--card-spacing)">
    <Card.Title>Opening position</Card.Title>
    <Card.Description>Choose where a saved chat opens</Card.Description>
  </Card.Header>
  <Card.Content class="min-h-0 flex-1 p-0">
    {#key position}
      <MessageScroller.Provider defaultScrollPosition={position}>
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item
                  messageId={`${message.id}`}
                  scrollAnchor={message.role === 'user'}
                >
                  <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                    <Message.Content>
                      <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                        <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      </MessageScroller.Provider>
    {/key}
  </Card.Content>
  <Card.Footer class="border-t">
    <Tabs.Root bind:value={position} class="w-full">
      <Tabs.List variant="secondary" class="w-full">
        {#each positions as value (value)}
          <Tabs.Trigger {value}>{value}</Tabs.Trigger>
        {/each}
      </Tabs.List>
    </Tabs.Root>
  </Card.Footer>
</Card.Root>
```

## Load history

Messages that you add at the start do not move the view.

```svelte run
<script lang="ts">
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  const messages = [
    { id: 1, role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 2,
      role: 'assistant',
      text: 'Exports started to back up at 09:42 and the alert fired when the queue passed its limit.\n\nExports for large workspaces ran about 12 minutes late.',
    },
    { id: 3, role: 'user', text: 'Was checkout affected?' },
    {
      id: 4,
      role: 'assistant',
      text: 'No. Payments, orders and emails stayed within their normal times.\n\nOnly the export queue was slower than usual.',
    },
    { id: 5, role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 6,
      role: 'assistant',
      text: 'Only the export worker. Large files moved to the shared retry policy, so each failed attempt held a worker for longer.\n\nThe app deploy did not touch checkout or billing.',
    },
    { id: 7, role: 'user', text: 'Do we need to roll back?' },
    {
      id: 8,
      role: 'assistant',
      text: 'Not yet. The queue is recovering, and the oldest job is now under five minutes old.\n\nKeep the rollback ready in case it starts to climb again.',
    },
  ];

  let loaded = $state(false);
</script>

<MessageScroller.Provider>
  <Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b pb-(--card-spacing)">
      <Card.Title>Load history</Card.Title>
      <Card.Description>Earlier messages keep your place</Card.Description>
      <Card.Action>
        <Button
          variant="text"
          size="icon-sm"
          aria-label="Reset"
          disabled={!loaded}
          onclick={() => (loaded = false)}
        >
          <Icon icon={refreshIcon} />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each loaded ? messages : messages.slice(-4) as message (message.id)}
              <MessageScroller.Item messageId={`${message.id}`} scrollAnchor={false}>
                <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                      <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
    <Card.Footer class="border-t py-(--card-spacing)">
      <Button variant="tonal" class="w-full" disabled={loaded} onclick={() => (loaded = true)}>
        {loaded ? 'History loaded' : 'Load history'}
      </Button>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

## Animation

Animate the message, not the `Item`, and use only transforms and opacity. The size of the row then stays the same, so scrolling stays correct.

```svelte run
<script lang="ts">
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import chatBubbleIcon from '@material-symbols/svg-600/rounded/chat_bubble.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as Select from '#lib/components/ui/select/index.js';

  // Each turn is a question and the reply to it.
  const turns = [
    [
      'The whole thread jumps around each time a reply streams in. How do I stop that?',
      'Wrap the list in a message scroller and turn on auto scroll. The view stays at the end while the reply grows, so the newest text is always in sight.\n\nIt only follows while the reader is at the end. When they scroll up to read something, it stops and keeps their place.',
    ],
    [
      'And when someone sends a new message?',
      'Set scrollAnchor on that message. It settles near the top of the view and the reply fills the space below it.\n\nA small part of the previous reply stays visible above it, so the reader keeps the context.',
    ],
    [
      'How do they get back to the newest message?',
      'A button appears at the bottom as soon as there is something below the view. One tap scrolls to the end and starts following again.',
    ],
  ];

  const animations = {
    Fade: 'animate-in fade-in',
    'Slide up': 'animate-in fade-in slide-in-from-bottom-4 spring-fast',
    'Slide in': 'animate-in fade-in slide-in-from-end-8 spring-fast',
    Pop: 'origin-bottom-right animate-in fade-in zoom-in-75 spring-fast',
  };

  let animation = $state<keyof typeof animations>('Pop');

  type ChatMessage = { id: number; role: 'user' | 'assistant'; text: string };

  let messages = $state<ChatMessage[]>([]);
  let busy = $state(false);
  const next = $derived(turns[messages.length / 2]);

  async function send() {
    const [question, reply] = next;
    const id = messages.length;

    busy = true;
    messages.push(
      { id, role: 'user', text: question },
      { id: id + 1, role: 'assistant', text: '' },
    );

    for (const word of reply.split(/(?<= )/)) {
      await new Promise((resolve) => setTimeout(resolve, 20));
      messages[id + 1].text += word;
    }

    busy = false;
  }
</script>

<MessageScroller.Provider>
  <Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b pb-(--card-spacing)">
      <Card.Title>Animation</Card.Title>
      <Card.Description>Choose how your messages enter</Card.Description>
      <Card.Action>
        <Button
          variant="text"
          size="icon-sm"
          aria-label="Reset"
          disabled={busy || messages.length === 0}
          onclick={() => (messages = [])}
        >
          <Icon icon={refreshIcon} />
        </Button>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      {#if messages.length === 0}
        <Empty.Root class="h-full">
          <Empty.Header>
            <Empty.Media variant="icon">
              <Icon icon={chatBubbleIcon} />
            </Empty.Media>
            <Empty.Title>No messages yet</Empty.Title>
            <Empty.Description>Send the first message to see it enter.</Empty.Description>
          </Empty.Header>
        </Empty.Root>
      {:else}
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content aria-busy={busy} class="p-(--card-spacing)">
              {#each messages as message (message.id)}
                <MessageScroller.Item
                  messageId={`${message.id}`}
                  scrollAnchor={message.role === 'user'}
                >
                  <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                    <Message.Content
                      class={message.role === 'user' ? animations[animation] : undefined}
                    >
                      <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                        <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
              {/each}
            </MessageScroller.Content>
          </MessageScroller.Viewport>
          <MessageScroller.Button />
        </MessageScroller.Root>
      {/if}
    </Card.Content>
    <Card.Footer class="border-t py-(--card-spacing)">
      <Select.Root type="single" bind:value={animation}>
        <Select.Trigger aria-label="Animation" class="w-36">{animation}</Select.Trigger>
        <Select.Content>
          {#each Object.keys(animations) as name (name)}
            <Select.Item value={name} label={name} />
          {/each}
        </Select.Content>
      </Select.Root>
      <Button
        size="icon-sm"
        aria-label="Send"
        class="ms-auto"
        disabled={!next || busy}
        onclick={send}
      >
        <Icon icon={arrowUpwardIcon} />
      </Button>
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```

## Commands

`useMessageScroller` returns `scrollToMessage`, `scrollToStart` and `scrollToEnd`. Call it inside the provider: in a component you place there, or with `{@const}` as below.

```svelte run
<script lang="ts">
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  const messages = [
    { id: 1, role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 2,
      role: 'assistant',
      text: 'Exports started to back up at 09:42 and the alert fired when the queue passed its limit.\n\nExports for large workspaces ran about 12 minutes late.',
    },
    { id: 3, role: 'user', text: 'Was checkout affected?' },
    {
      id: 4,
      role: 'assistant',
      text: 'No. Payments, orders and emails stayed within their normal times.\n\nOnly the export queue was slower than usual.',
    },
    { id: 5, role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 6,
      role: 'assistant',
      text: 'Only the export worker. Large files moved to the shared retry policy, so each failed attempt held a worker for longer.\n\nThe app deploy did not touch checkout or billing.',
    },
    { id: 7, role: 'user', text: 'Do we need to roll back?' },
    {
      id: 8,
      role: 'assistant',
      text: 'Not yet. The queue is recovering, and the oldest job is now under five minutes old.\n\nKeep the rollback ready in case it starts to climb again.',
    },
  ];
</script>

<MessageScroller.Provider defaultScrollPosition="end">
  {const scroller = MessageScroller.useMessageScroller()}
  <Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b pb-(--card-spacing)">
      <Card.Title>Commands</Card.Title>
      <Card.Description>Scroll the chat from outside</Card.Description>
      <Card.Action>
        <DropdownMenu.Root>
          <DropdownMenu.Trigger>
            {#snippet child({ props })}
              <Button {...props} variant="tonal" size="sm">
                Jump to
                <Icon icon={keyboardArrowDownIcon} data-icon="inline-end" />
              </Button>
            {/snippet}
          </DropdownMenu.Trigger>
          <DropdownMenu.Content align="end" class="w-72">
            {#each messages.filter((message) => message.role === 'user') as message (message.id)}
              <DropdownMenu.Item
                onSelect={() =>
                  scroller.scrollToMessage(`${message.id}`, { align: 'start', behavior: 'smooth' })
                }
              >
                <span class="truncate">{message.text}</span>
              </DropdownMenu.Item>
            {/each}
          </DropdownMenu.Content>
        </DropdownMenu.Root>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each messages as message (message.id)}
              <MessageScroller.Item
                messageId={`${message.id}`}
                scrollAnchor={message.role === 'user'}
              >
                <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                      <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
  </Card.Root>
</MessageScroller.Provider>
```

## Visibility

`useMessageScrollerVisibility` returns `currentAnchorId` and `visibleMessageIds`.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as HoverCard from '#lib/components/ui/hover-card/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  const messages = [
    { id: 1, role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 2,
      role: 'assistant',
      text: 'Exports started to back up at 09:42 and the alert fired when the queue passed its limit.\n\nExports for large workspaces ran about 12 minutes late.',
    },
    { id: 3, role: 'user', text: 'Was checkout affected?' },
    {
      id: 4,
      role: 'assistant',
      text: 'No. Payments, orders and emails stayed within their normal times.\n\nOnly the export queue was slower than usual.',
    },
    { id: 5, role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 6,
      role: 'assistant',
      text: 'Only the export worker. Large files moved to the shared retry policy, so each failed attempt held a worker for longer.\n\nThe app deploy did not touch checkout or billing.',
    },
    { id: 7, role: 'user', text: 'Do we need to roll back?' },
    {
      id: 8,
      role: 'assistant',
      text: 'Not yet. The queue is recovering, and the oldest job is now under five minutes old.\n\nKeep the rollback ready in case it starts to climb again.',
    },
  ];
</script>

<MessageScroller.Provider scrollMargin={12} defaultScrollPosition="start">
  {const scroller = MessageScroller.useMessageScroller()}
  {const visibility = MessageScroller.useMessageScrollerVisibility()}
  {const questions = $derived(messages.filter((message) => message.role === 'user'))}
  <Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b pb-(--card-spacing)">
      <Card.Title>Outline</Card.Title>
      <Card.Description>The menu marks the question you are reading</Card.Description>
      <Card.Action>
        <HoverCard.Root openDelay={0} closeDelay={100}>
          <HoverCard.Trigger>
            {#snippet child({ props })}
              <Button {...props} variant="text" size="icon-sm" aria-label="Outline">
                <span class="flex flex-col gap-1">
                  {#each questions as { id } (id)}
                    <span
                      data-current={`${id}` === visibility.currentAnchorId || undefined}
                      class="h-0.5 w-4 rounded-full bg-outline-variant transition-colors effects data-current:bg-primary"
                    ></span>
                  {/each}
                </span>
              </Button>
            {/snippet}
          </HoverCard.Trigger>
          <HoverCard.Content align="end" class="flex w-72 flex-col gap-0.5 p-1">
            {#each questions as { id, text } (id)}
              {const current = $derived(`${id}` === visibility.currentAnchorId)}
              <Button
                variant={current ? 'tonal' : 'text'}
                size="sm"
                class="justify-start"
                aria-current={current ? 'location' : undefined}
                onclick={() =>
                  scroller.scrollToMessage(`${id}`, { align: 'start', behavior: 'smooth' })
                }
              >
                <span class="truncate">{text}</span>
              </Button>
            {/each}
          </HoverCard.Content>
        </HoverCard.Root>
      </Card.Action>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each messages as message (message.id)}
              <MessageScroller.Item
                messageId={`${message.id}`}
                scrollAnchor={message.role === 'user'}
              >
                <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                      <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
  </Card.Root>
</MessageScroller.Provider>
```

## Scrollable

`useMessageScrollerScrollable` tells you whether there is more at the `start` and at the `end`.

```svelte run
<script lang="ts">
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';

  const messages = [
    { id: 1, role: 'user', text: 'Can you summarize the incident channel?' },
    {
      id: 2,
      role: 'assistant',
      text: 'Exports started to back up at 09:42 and the alert fired when the queue passed its limit.\n\nExports for large workspaces ran about 12 minutes late.',
    },
    { id: 3, role: 'user', text: 'Was checkout affected?' },
    {
      id: 4,
      role: 'assistant',
      text: 'No. Payments, orders and emails stayed within their normal times.\n\nOnly the export queue was slower than usual.',
    },
    { id: 5, role: 'user', text: 'What changed in the last deploy?' },
    {
      id: 6,
      role: 'assistant',
      text: 'Only the export worker. Large files moved to the shared retry policy, so each failed attempt held a worker for longer.\n\nThe app deploy did not touch checkout or billing.',
    },
    { id: 7, role: 'user', text: 'Do we need to roll back?' },
    {
      id: 8,
      role: 'assistant',
      text: 'Not yet. The queue is recovering, and the oldest job is now under five minutes old.\n\nKeep the rollback ready in case it starts to climb again.',
    },
  ];
</script>

<MessageScroller.Provider defaultScrollPosition="start">
  {const scrollable = MessageScroller.useMessageScrollerScrollable()}
  <Card.Root variant="outlined" class="h-140 w-full max-w-sm gap-0 pb-0">
    <Card.Header class="border-b pb-(--card-spacing)">
      <Card.Title>Scroll status</Card.Title>
      <Card.Description>The footer shows where you can scroll</Card.Description>
    </Card.Header>
    <Card.Content class="min-h-0 flex-1 p-0">
      <MessageScroller.Root>
        <MessageScroller.Viewport>
          <MessageScroller.Content class="p-(--card-spacing)">
            {#each messages as message (message.id)}
              <MessageScroller.Item
                messageId={`${message.id}`}
                scrollAnchor={message.role === 'user'}
              >
                <Message.Root align={message.role === 'user' ? 'end' : 'start'}>
                  <Message.Content>
                    <Bubble.Root variant={message.role === 'user' ? 'tonal' : 'text'}>
                      <Bubble.Content class="whitespace-pre-wrap">{message.text}</Bubble.Content>
                    </Bubble.Root>
                  </Message.Content>
                </Message.Root>
              </MessageScroller.Item>
            {/each}
          </MessageScroller.Content>
        </MessageScroller.Viewport>
        <MessageScroller.Button />
      </MessageScroller.Root>
    </Card.Content>
    <Card.Footer class="justify-center border-t py-(--card-spacing) text-on-surface-variant">
      {#if scrollable.start && scrollable.end}
        You can scroll both ways
      {:else if scrollable.end}
        You are at the start
      {:else if scrollable.start}
        You are at the end
      {:else}
        All messages fit
      {/if}
    </Card.Footer>
  </Card.Root>
</MessageScroller.Provider>
```
