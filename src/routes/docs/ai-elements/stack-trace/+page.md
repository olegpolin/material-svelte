---
title: Stack Trace
description: A failed tool call with its stack frames.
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

  const stack = `TypeError: Cannot read properties of undefined (reading 'email')
    at seedUsers (scripts/seed.ts:27:34)
    at main (scripts/seed.ts:51:9)
    at Module.load (node:internal/modules/cjs/loader:1289:32)`;

  let running = $state(false);

  async function replay() {
    running = true;
    await new Promise((resolve) => setTimeout(resolve, 1500));
    running = false;
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal"><Bubble.Content>Seed the database.</Bubble.Content></Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        {#if running}
          <Trace.Line status="running">
            <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
            <Trace.Title>Running pnpm db:seed</Trace.Title>
          </Trace.Line>
        {:else}
          <Trace.Collapsible open>
            <Trace.CollapsibleTrigger>
              <Trace.Line status="error">
                <Trace.Icon><Icon icon={terminalIcon} /></Trace.Icon>
                <Trace.Title>Failed: {stack.split('\n')[0]}</Trace.Title>
              </Trace.Line>
            </Trace.CollapsibleTrigger>
            <Trace.CollapsibleContent>
              <CodeBlock.Root variant="error" size="sm">
                <CodeBlock.Content wrap class="max-h-64" code={stack} />
              </CodeBlock.Root>
            </Trace.CollapsibleContent>
          </Trace.Collapsible>
        {/if}
      </Trace.Root>
      {#if !running}
        <p>The seed failed in seedUsers. One user has no profile, so profile.email is undefined.</p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if !running}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

## Installation

Add the [Trace](/docs/components/trace) and [Code Block](/docs/components/code-block) components. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

```svelte
<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="error">
        <Trace.Title>Failed: {stack.split('\n')[0]}</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <CodeBlock.Root variant="error" size="sm">
        <CodeBlock.Content wrap class="max-h-64" code={stack} />
      </CodeBlock.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

A stack contains file paths from your server, so only send it in development.

## Frame links

Turn your own frames into links and fold the frames of your dependencies.

```svelte run
<script lang="ts">
  import cancelIcon from '@material-symbols/svg-600/rounded/cancel.svg?raw';
  import codeIcon from '@material-symbols/svg-600/rounded/code.svg?raw';
  import layersIcon from '@material-symbols/svg-600/rounded/layers.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const STACK = `TypeError: Cannot read properties of undefined (reading 'total')
    at formatInvoice (src/lib/billing.ts:42:31)
    at InvoiceRow (src/lib/invoice-row.svelte:18:12)
    at update_reaction (node_modules/svelte/src/internal/client/runtime.js:266:53)
    at execute_derived (node_modules/svelte/src/internal/client/reactivity/deriveds.js:310:11)
    at update_effect (node_modules/svelte/src/internal/client/runtime.js:463:18)`;

  function parseFrame(line: string) {
    const match = line.match(/^at (.+) \((.+):(\d+):(\d+)\)$/);

    return {
      line,
      name: match?.[1],
      file: match?.[2],
      lineNumber: match?.[3],
      internal: line.includes('node_modules'),
    };
  }

  const [error, ...lines] = STACK.split('\n').map((line) => line.trim());
  const frames = lines.map(parseFrame);
  const appFrames = frames.filter((frame) => !frame.internal);
  const internalFrames = frames.filter((frame) => frame.internal);
</script>

<Trace.Root class="max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="error">
        <Trace.Icon>
          <Icon icon={cancelIcon} />
        </Trace.Icon>
        <Trace.Title>Failed: {error}</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent class="flex flex-col gap-2">
      <p class="font-mono type-body-sm text-error">{error}</p>
      <Trace.Root>
        {#each appFrames as frame, index (index)}
          <a href="##">
            <Trace.Line>
              <Trace.Icon>
                <Icon icon={codeIcon} />
              </Trace.Icon>
              <Trace.Title>{frame.name} in {frame.file}:{frame.lineNumber}</Trace.Title>
            </Trace.Line>
          </a>
        {/each}
        <Trace.Collapsible>
          <Trace.CollapsibleTrigger>
            <Trace.Line>
              <Trace.Icon>
                <Icon icon={layersIcon} />
              </Trace.Icon>
              <Trace.Title>{internalFrames.length} framework frames</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <ol
              class="flex flex-col gap-1 overflow-x-auto rounded-md bg-surface-container-high p-3 font-mono type-body-sm"
            >
              {#each internalFrames as frame, index (index)}
                <li class="whitespace-nowrap">
                  {frame.line}
                </li>
              {/each}
            </ol>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```
