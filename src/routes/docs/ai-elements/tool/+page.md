---
title: Tool
description: A tool call, from input to output.
---

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const calls = [
    { command: 'node --version', output: 'v24.18.0' },
    { command: 'npm --version', output: '11.6.2' },
    { command: 'pnpm --version', output: 'command not found: pnpm', failed: true },
  ];

  // How many calls have finished.
  let done = $state(calls.length);

  async function replay() {
    for (done = 0; done < calls.length; done += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Which package managers are installed?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        {#each calls.slice(0, done + 1) as { command, output, failed }, index (command)}
          {#if index === done}
            <Trace.Line status="running">
              <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
              <Trace.Title>Running {command}</Trace.Title>
            </Trace.Line>
          {:else}
            <Trace.Collapsible>
              <Trace.CollapsibleTrigger>
                <Trace.Line status={failed ? 'error' : undefined}>
                  <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
                  <Trace.Title>{failed ? 'Failed to run' : 'Ran'} {command}</Trace.Title>
                </Trace.Line>
              </Trace.CollapsibleTrigger>
              <Trace.CollapsibleContent>
                <CodeBlock.Root size="sm">
                  <CodeBlock.Content wrap class="max-h-64" code={output} />
                </CodeBlock.Root>
              </Trace.CollapsibleContent>
            </Trace.Collapsible>
          {/if}
        {/each}
      </Trace.Root>
      {#if done === calls.length}
        <p>Node 24 and npm 11 are installed. pnpm is not.</p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if done === calls.length}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

## Installation

Add the [Trace](/docs/components/trace) and [Code Block](/docs/components/code-block) components. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button), [Message](/docs/components/message) and [Sheet](/docs/components/sheet).

## Usage

Use a `Trace.Line` while the tool runs and a `Trace.Collapsible` when it has output.

```svelte
<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
        <Trace.Title>Ran git status</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={output} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## States

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const status = ` M app/api/chat/route.ts
 M src/lib/chat.svelte`;
</script>

<Trace.Root class="max-w-sm">
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={terminalIcon} />
        </Trace.Icon>
        <Trace.Title>Ran git status --short</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={status} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="error">
        <Trace.Icon>
          <Icon icon={terminalIcon} />
        </Trace.Icon>
        <Trace.Title>Failed to run pnpm dev</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code="Command timed out after 120 seconds." />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={terminalIcon} />
    </Trace.Icon>
    <Trace.Title>Denied rm -rf dist</Trace.Title>
  </Trace.Line>
  <Trace.Line status="running">
    <Trace.Icon>
      <Icon icon={terminalIcon} />
    </Trace.Icon>
    <Trace.Title>Running pnpm test</Trace.Title>
  </Trace.Line>
</Trace.Root>
```

| Tool call | `status`  | Title           |
| --------- | --------- | --------------- |
| Running   | `running` | Running …       |
| Done      | none      | Ran …           |
| Failed    | `error`   | Failed to run … |
| Denied    | none      | Denied …        |

A call that waits for approval is a question, so it is not a line. See [Confirmation](/docs/ai-elements/confirmation).

## Output in a sheet

Use a `Sheet.Trigger` around the line to show long output in a [Sheet](/docs/components/sheet).

```svelte run
<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const content = `{
  "name": "my-app",
  "private": true,
  "devDependencies": {
    "@sveltejs/kit": "^3.0.0",
    "svelte": "^5.0.0",
    "vite": "^8.0.0"
  }
}`;
</script>

<Trace.Root class="max-w-sm">
  <Sheet.Root>
    <Sheet.Trigger>
      <Trace.Line>
        <Trace.Icon><Icon icon={descriptionIcon} /></Trace.Icon>
        <Trace.Title>Read package.json</Trace.Title>
        <Trace.Icon><Icon icon={chevronRightIcon} class="rtl:-scale-x-100" /></Trace.Icon>
      </Trace.Line>
    </Sheet.Trigger>
    <Sheet.Content>
      <Sheet.Header>
        <Sheet.Title>package.json</Sheet.Title>
        <Sheet.Description>{content.split('\n').length} lines</Sheet.Description>
      </Sheet.Header>
      <CodeBlock.Root class="mx-6 mb-6 w-auto">
        <CodeBlock.Content lineNumbers code={content} />
      </CodeBlock.Root>
    </Sheet.Content>
  </Sheet.Root>
</Trace.Root>
```
