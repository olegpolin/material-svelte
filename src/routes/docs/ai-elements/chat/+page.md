---
title: Chat
description: A conversation that keeps your place while the reply streams.
---

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import attachFileIcon from '@material-symbols/svg-600/rounded/attach_file.svg?raw';
  import chatBubbleIcon from '@material-symbols/svg-600/rounded/chat_bubble.svg?raw';
  import languageIcon from '@material-symbols/svg-600/rounded/language.svg?raw';
  import neurologyIcon from '@material-symbols/svg-600/rounded/neurology.svg?raw';
  import refreshIcon from '@material-symbols/svg-600/rounded/refresh.svg?raw';
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import travelExploreIcon from '@material-symbols/svg-600/rounded/travel_explore.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import * as Empty from '#lib/components/ui/empty/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as MessageScroller from '#lib/components/ui/message-scroller/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  type Turn = {
    question: string;
    reply: string;
    thought?: string;
    command?: string;
    output?: string;
    code?: string;
  };

  const script: Turn[] = [
    {
      question: 'Add a dark mode toggle to the settings page.',
      thought:
        'I need to know how themes are set up first. If mode-watcher is in the layout, the toggle only has to call setMode.',
      command: 'rg -l ModeWatcher src/routes',
      output: 'src/routes/+layout.svelte',
      reply:
        'The layout already uses mode-watcher, so the toggle only has to call setMode. I added it next to the Appearance heading.',
      code: "import { setMode } from 'mode-watcher';\n\nsetMode('dark');",
    },
    {
      question: 'Make it follow the system setting by default.',
      thought: 'The default lives on ModeWatcher. I should check what it is set to now.',
      command: 'rg -n defaultMode src/routes/+layout.svelte',
      output: '12:  <ModeWatcher defaultMode="light" />',
      reply:
        'It was set to light. New visitors now get the theme of their system, and the toggle has a System option to go back to it.',
      code: '<ModeWatcher defaultMode="system" />',
    },
    {
      question: 'Run the build before I ship it.',
      command: 'pnpm build',
      output: 'vite building for production...\n\n✓ built in 4.2s\n✓ prerendered 12 pages',
      reply:
        'The build passes, so it is ready to ship. It took 4.2 seconds and prerendered 12 pages.',
    },
  ];

  type Stage = 'thinking' | 'running' | 'replying' | 'done';

  let thread = $state<(Turn & { stage: Stage; length: number })[]>([]);
  let draft = $state<string>();
  let form = $state<HTMLFormElement>();

  const next = $derived(script[thread.length]);
  const text = $derived(draft ?? next?.question ?? '');
  const busy = $derived(thread.length > 0 && thread[thread.length - 1].stage !== 'done');
  const canSend = $derived(text.trim().length > 0 && !busy);

  const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  async function onsubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!canSend) return;

    const reply = 'This demo only knows its own messages. Press reset to start over.';
    thread.push({
      ...(draft === undefined ? next : { question: text.trim(), reply }),
      stage: 'thinking',
      length: 0,
    });
    draft = undefined;

    const turn = thread[thread.length - 1];
    await wait(turn.thought ? 2000 : 600);

    if (turn.command) {
      turn.stage = 'running';
      await wait(1200);
    }

    turn.stage = 'replying';

    for (turn.length = 0; turn.length < turn.reply.length; turn.length += 3) {
      await wait(20);
    }

    turn.stage = 'done';
  }
</script>

<Card.Root variant="outlined" class="h-160 w-full max-w-xl gap-0 pb-0">
  <Card.Header class="border-b pb-(--card-spacing)">
    <Card.Title>New chat</Card.Title>
    <Card.Description>Ask the agent to change your code</Card.Description>
    <Card.Action>
      <Button
        variant="text"
        size="icon-sm"
        aria-label="Reset"
        disabled={busy || thread.length === 0}
        onclick={() => (thread = [])}
      >
        <Icon icon={refreshIcon} />
      </Button>
    </Card.Action>
  </Card.Header>
  <Card.Content class="min-h-0 flex-1 p-0">
    {#if thread.length === 0}
      <Empty.Root class="h-full">
        <Empty.Header>
          <Empty.Media variant="icon"><Icon icon={chatBubbleIcon} /></Empty.Media>
          <Empty.Title>What should we build?</Empty.Title>
          <Empty.Description>
            The agent can read your code and run commands. Press send to start.
          </Empty.Description>
        </Empty.Header>
      </Empty.Root>
    {:else}
      <MessageScroller.Provider autoScroll>
        <MessageScroller.Root>
          <MessageScroller.Viewport>
            <MessageScroller.Content aria-busy={busy} class="p-(--card-spacing)">
              {#each thread as turn, index (index)}
                {const thinking = $derived(turn.stage === 'thinking')}
                {const running = $derived(turn.stage === 'running')}
                <MessageScroller.Item messageId="question-{index}" scrollAnchor>
                  <Message.Root align="end">
                    <Message.Content>
                      <Bubble.Root variant="tonal">
                        <Bubble.Content>{turn.question}</Bubble.Content>
                      </Bubble.Root>
                    </Message.Content>
                  </Message.Root>
                </MessageScroller.Item>
                <MessageScroller.Item messageId="reply-{index}">
                  <Message.Root>
                    <Message.Content class="gap-4">
                      <Trace.Root>
                        {#if turn.thought}
                          <Trace.Collapsible open={thinking}>
                            <Trace.CollapsibleTrigger>
                              <Trace.Line status={thinking ? 'running' : undefined}>
                                <Trace.Icon><Icon icon={neurologyIcon} /></Trace.Icon>
                                <Trace.Title>{thinking ? 'Thinking' : 'Thought'}</Trace.Title>
                              </Trace.Line>
                            </Trace.CollapsibleTrigger>
                            <Trace.CollapsibleContent>{turn.thought}</Trace.CollapsibleContent>
                          </Trace.Collapsible>
                        {:else if thinking}
                          <Trace.Line status="running">
                            <Trace.Title>Thinking</Trace.Title>
                          </Trace.Line>
                        {/if}
                        {#if running}
                          <Trace.Line status="running">
                            <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
                            <Trace.Title>Running {turn.command}</Trace.Title>
                          </Trace.Line>
                        {:else if turn.output && !thinking}
                          <Trace.Collapsible>
                            <Trace.CollapsibleTrigger>
                              <Trace.Line>
                                <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
                                <Trace.Title>Ran {turn.command}</Trace.Title>
                              </Trace.Line>
                            </Trace.CollapsibleTrigger>
                            <Trace.CollapsibleContent>
                              <CodeBlock.Root size="sm">
                                <CodeBlock.Content wrap code={turn.output} />
                              </CodeBlock.Root>
                            </Trace.CollapsibleContent>
                          </Trace.Collapsible>
                        {/if}
                      </Trace.Root>
                      {#if turn.length > 0}
                        <p>{turn.reply.slice(0, turn.length)}</p>
                      {/if}
                      {#if turn.code && turn.stage === 'done'}
                        <CodeBlock.Root><CodeBlock.Content wrap code={turn.code} /></CodeBlock.Root>
                      {/if}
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
  <Card.Footer class="py-(--card-spacing)">
    <form bind:this={form} class="w-full" {onsubmit}>
      <InputGroup.Root class="rounded-2xl">
        <InputGroup.Textarea
          bind:value={() => text, (value) => (draft = value ?? '')}
          aria-label="Message"
          placeholder="Ask the agent"
          onkeydown={(event) => {
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault();
              form?.requestSubmit();
            }
          }}
        />
        <InputGroup.Addon align="block-end">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger>
              {#snippet child({ props })}
                <InputGroup.Button {...props} size="icon-sm" aria-label="Add context">
                  <Icon icon={addIcon} />
                </InputGroup.Button>
              {/snippet}
            </DropdownMenu.Trigger>
            <DropdownMenu.Content align="start" side="top" class="w-48">
              <DropdownMenu.Item><Icon icon={attachFileIcon} />Photos and files</DropdownMenu.Item>
              <DropdownMenu.Item><Icon icon={travelExploreIcon} />Deep research</DropdownMenu.Item>
              <DropdownMenu.Item><Icon icon={languageIcon} />Web search</DropdownMenu.Item>
            </DropdownMenu.Content>
          </DropdownMenu.Root>
          <InputGroup.Button
            type="submit"
            variant="filled"
            size="icon-sm"
            aria-label="Send"
            class="ms-auto"
            disabled={!canSend}
          >
            <Icon icon={arrowUpwardIcon} />
          </InputGroup.Button>
        </InputGroup.Addon>
      </InputGroup.Root>
    </form>
  </Card.Footer>
</Card.Root>
```

Each turn is a [Message](/docs/ai-elements/message) inside a [Message Scroller](/docs/components/message-scroller). The field is a [Prompt Input](/docs/ai-elements/prompt-input).

## Installation

Add the [Message Scroller](/docs/components/message-scroller), [Message](/docs/components/message), [Bubble](/docs/components/bubble) and [Input Group](/docs/components/input-group) components. The demo also uses [Trace](/docs/components/trace), [Code Block](/docs/components/code-block), [Card](/docs/components/card), [Empty](/docs/components/empty) and [Dropdown Menu](/docs/components/dropdown-menu). The examples also use [Button](/docs/components/button).

## Usage

```svelte
<MessageScroller.Provider autoScroll>
  <MessageScroller.Root>
    <MessageScroller.Viewport>
      <MessageScroller.Content>
        <MessageScroller.Item messageId={id} scrollAnchor>
          <Message.Root align="end">
            <Message.Content>
              <Bubble.Root variant="tonal">
                <Bubble.Content>{text}</Bubble.Content>
              </Bubble.Root>
            </Message.Content>
          </Message.Root>
        </MessageScroller.Item>
      </MessageScroller.Content>
    </MessageScroller.Viewport>
    <MessageScroller.Button />
  </MessageScroller.Root>
</MessageScroller.Provider>
```

Set `scrollAnchor` on the reader's messages. A new question settles near the top and the reply streams in below it. `autoScroll` follows the reply while the reader is at the end.
