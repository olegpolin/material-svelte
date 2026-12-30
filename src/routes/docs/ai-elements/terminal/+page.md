---
title: Terminal
description: A command an agent runs, with its output while it streams.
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

  const commands = [
    { name: 'pnpm lint', output: ['> eslint .'] },
    {
      name: 'pnpm test',
      output: [
        '> vitest run',
        '',
        ' ✓ src/lib/chat.test.ts (6 tests) 41ms',
        ' ✓ src/lib/message.test.ts (9 tests) 212ms',
        '',
        ' Test Files  2 passed (2)',
        '      Tests  15 passed (15)',
      ],
    },
    {
      name: 'pnpm build',
      output: [
        '> vite build',
        '',
        '✓ 312 modules transformed.',
        'dist/index.html           0.46 kB',
        'dist/assets/index.css    18.20 kB',
        'dist/assets/index.js     61.75 kB',
        '✓ built in 1.42s',
      ],
    },
  ];

  let current = $state(commands.length);
  let lines = $state(0);

  async function replay() {
    for (current = 0; current < commands.length; current += 1) {
      for (lines = 0; lines <= commands[current].output.length; lines += 1) {
        await new Promise((resolve) => setTimeout(resolve, 200));
      }
    }
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Run the checks, then build the app.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        {#each commands.slice(0, current + 1) as { name, output }, index (name)}
          {const running = $derived(index === current)}
          <Trace.Collapsible open={running || (index === 2 && current === 3)}>
            <Trace.CollapsibleTrigger>
              <Trace.Line status={running ? 'running' : undefined}>
                <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
                <Trace.Title>{running ? 'Running' : 'Ran'} {name}</Trace.Title>
              </Trace.Line>
            </Trace.CollapsibleTrigger>
            <Trace.CollapsibleContent>
              <CodeBlock.Root size="sm">
                <CodeBlock.Content
                  wrap
                  class="max-h-64"
                  code={(running ? output.slice(0, lines) : output).join('\n')}
                />
              </CodeBlock.Root>
            </Trace.CollapsibleContent>
          </Trace.Collapsible>
        {/each}
      </Trace.Root>
      {#if current === commands.length}
        <p>Lint and tests pass, and the build is ready.</p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if current === commands.length}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

## Installation

Add the [Trace](/docs/components/trace) and [Code Block](/docs/components/code-block) components. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

```svelte
<Trace.Root>
  <Trace.Collapsible open={running}>
    <Trace.CollapsibleTrigger>
      <Trace.Line status={running ? 'running' : undefined}>
        <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
        <Trace.Title>{running ? 'Running' : 'Ran'} pnpm build</Trace.Title>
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

## Exit code

A command that exits with a code other than `0` failed. Set `status="error"`.

```svelte run
<script lang="ts">
  import terminalIcon from '@material-symbols/svg-600/rounded/terminal.svg?raw';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const LINT_OUTPUT = `> acme-chat@0.1.0 lint
> eslint .

app/api/chat/route.ts
  14:7  error  'model' is assigned a value but never used  no-unused-vars

src/lib/chat.svelte
  42:5  error  'messages' is assigned a value but never used  no-unused-vars

✖ 2 problems (2 errors, 0 warnings)

 ELIFECYCLE  Command failed with exit code 1.`;
</script>

<Trace.Root class="max-w-sm">
  <Trace.Line>
    <Trace.Icon>
      <Icon icon={terminalIcon} />
    </Trace.Icon>
    <Trace.Title>Ran pnpm install</Trace.Title>
  </Trace.Line>
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="error">
        <Trace.Icon>
          <Icon icon={terminalIcon} />
        </Trace.Icon>
        <Trace.Title>pnpm lint exited with code 1</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={LINT_OUTPUT} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```
