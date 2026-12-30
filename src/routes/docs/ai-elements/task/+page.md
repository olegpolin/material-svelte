---
title: Task
description: The steps an agent takes, shown as it takes them.
---

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  // `start` is the number of steps in the tasks before this one.
  const tasks = [
    {
      title: ['Finding the project files', 'Found the project files'],
      start: 0,
      steps: [
        ['Searching for svelte:head', 'Searched for svelte:head'],
        ['Reading +layout.svelte', 'Read +layout.svelte'],
        ['Reading +page.svelte', 'Read +page.svelte'],
      ],
    },
    {
      title: ['Updating the page metadata', 'Updated the page metadata'],
      start: 3,
      steps: [
        ['Editing +layout.svelte', 'Edited +layout.svelte'],
        ['Editing +page.svelte', 'Edited +page.svelte'],
      ],
    },
  ];

  let done = $state(5);

  async function replay() {
    for (done = 0; done < 5; done += 1) {
      await new Promise((resolve) => setTimeout(resolve, 900));
    }
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Add a title and description to the home page.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        {#each tasks as { title, start, steps } (start)}
          {const running = $derived(done < start + steps.length)}
          {#if done >= start}
            <Trace.Collapsible open={running}>
              <Trace.CollapsibleTrigger>
                <Trace.Line status={running ? 'running' : undefined}>
                  <Trace.Icon>
                    {#if running}<Spinner />{:else}<Icon icon={checkCircleIcon} />{/if}
                  </Trace.Icon>
                  <Trace.Title>{title[running ? 0 : 1]}</Trace.Title>
                </Trace.Line>
              </Trace.CollapsibleTrigger>
              <Trace.CollapsibleContent>
                <Trace.Root>
                  {#each steps.slice(0, done - start + 1) as step, index (index)}
                    {const active = $derived(start + index === done)}
                    <Trace.Line status={active ? 'running' : undefined}>
                      <Trace.Title>{step[active ? 0 : 1]}</Trace.Title>
                    </Trace.Line>
                  {/each}
                </Trace.Root>
              </Trace.CollapsibleContent>
            </Trace.Collapsible>
          {/if}
        {/each}
      </Trace.Root>
      {#if done === 5}
        <p>Added defaults to the layout, and a title and description for the home page.</p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if done === 5}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

Use a task when the agent only knows the next step after the last one. When it knows every step from the start, use a [Plan](/docs/ai-elements/plan).

## Installation

Add the [Trace](/docs/components/trace) and [Spinner](/docs/components/spinner) components. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

```svelte
<Trace.Root>
  <Trace.Collapsible open={running}>
    <Trace.CollapsibleTrigger>
      <Trace.Line status={running ? 'running' : undefined}>
        <Trace.Title>Found the project files</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        <Trace.Line>
          <Trace.Title>Read +page.svelte</Trace.Title>
        </Trace.Line>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Status

Set the status of a task from its steps.

| Steps                   | `status`  | Title                              |
| ----------------------- | --------- | ---------------------------------- |
| A step is still running | `running` | Updating the page metadata         |
| A step failed           | `error`   | Failed to update the page metadata |
| Every step is done      | none      | Updated the page metadata          |
