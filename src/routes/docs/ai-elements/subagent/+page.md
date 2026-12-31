---
title: Subagent
description: A subagent's run, with its tool calls and result.
---

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as CodeBlock from '#lib/components/ui/code-block/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const steps = [
    {
      command: 'grep -rn cacheKey scripts',
      output: 'scripts/optimize-images.ts:14:  const cacheKey = process.env.COMMIT_SHA',
    },
    { command: 'ls static/images | wc -l', output: '1240' },
  ];

  let done = $state(steps.length);
  const running = $derived(done < steps.length);

  async function replay() {
    for (done = 0; done < steps.length; done += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1400));
    }
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Why does image optimization run on every deploy?</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        <Trace.Collapsible open>
          <Trace.CollapsibleTrigger>
            <Trace.Line status={running ? 'running' : undefined}>
              <Trace.Icon>
                {#if running}<Spinner />{:else}<Icon icon={checkCircleIcon} />{/if}
              </Trace.Icon>
              <Trace.Title>{running ? 'Running' : 'Ran'} the research subagent</Trace.Title>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent class="flex flex-col gap-3">
            <Trace.Root>
              {#each steps.slice(0, done + 1) as { command, output }, index (command)}
                {#if index === done}
                  <Trace.Line status="running">
                    <Trace.Icon><Spinner /></Trace.Icon>
                    <Trace.Title>Running {command}</Trace.Title>
                  </Trace.Line>
                {:else}
                  <Trace.Collapsible>
                    <Trace.CollapsibleTrigger>
                      <Trace.Line>
                        <Trace.Icon><Icon icon={checkCircleIcon} /></Trace.Icon>
                        <Trace.Title>Ran {command}</Trace.Title>
                      </Trace.Line>
                    </Trace.CollapsibleTrigger>
                    <Trace.CollapsibleContent>
                      <CodeBlock.Root size="sm">
                        <CodeBlock.Content wrap code={output} />
                      </CodeBlock.Root>
                    </Trace.CollapsibleContent>
                  </Trace.Collapsible>
                {/if}
              {/each}
            </Trace.Root>
            {#if !running}
              <p>
                The cache key is the commit hash, so every deploy optimizes all 1,240 images again.
              </p>
            {/if}
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
      {#if !running}
        <p>
          The cache key changes with every commit. Use a hash of the image folder instead, and
          unchanged images are skipped.
        </p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if !running}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

## Installation

Add the [Trace](/docs/components/trace), [Code Block](/docs/components/code-block), [Badge](/docs/components/badge) and [Spinner](/docs/components/spinner) components. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

Nest a `Trace.Root` with the tool calls inside the line of the run.

```svelte
<Trace.Root>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Title>Ran the research subagent</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent class="flex flex-col gap-3">
      <Trace.Root>
        <Trace.Line>
          <Trace.Title>Ran grep -rn cacheKey scripts</Trace.Title>
        </Trace.Line>
      </Trace.Root>
      <p>The cache key is the commit hash.</p>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Running

Show the tool calls so far, and add the result when the subagent finishes.

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="running">
        <Trace.Icon>
          <Spinner />
        </Trace.Icon>
        <Trace.Title>Running the research agent</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        <Trace.Line>
          <Trace.Icon>
            <Icon icon={checkCircleIcon} />
          </Trace.Icon>
          <Trace.Title>Ran grep -rn cacheKey scripts</Trace.Title>
        </Trace.Line>
        <Trace.Line status="running">
          <Trace.Icon>
            <Spinner />
          </Trace.Icon>
          <Trace.Title>Running sed -n 13,15p scripts/optimize-images.ts</Trace.Title>
        </Trace.Line>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Details

Show the model and tools as badges, and the duration in a `Trace.Description`.

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';
</script>

<Trace.Root class="max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={checkCircleIcon} />
        </Trace.Icon>
        <Trace.Title>Ran the research agent</Trace.Title>
        <Trace.Description>48s</Trace.Description>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent class="flex flex-col gap-3">
      <div class="flex flex-wrap gap-1.5">
        <Badge variant="tonal">Fast</Badge>
        <Badge variant="outlined" class="font-mono">runCommand</Badge>
      </div>
      <p>Find out why image optimization reruns on every deploy.</p>
      <Trace.Root>
        <Trace.Line>
          <Trace.Icon>
            <Icon icon={checkCircleIcon} />
          </Trace.Icon>
          <Trace.Title>Ran grep -rn cacheKey scripts</Trace.Title>
        </Trace.Line>
        <Trace.Line>
          <Trace.Icon>
            <Icon icon={checkCircleIcon} />
          </Trace.Icon>
          <Trace.Title>Ran sed -n 13,15p scripts/optimize-images.ts</Trace.Title>
        </Trace.Line>
      </Trace.Root>
      <p>The cache is keyed on the commit SHA.</p>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```
