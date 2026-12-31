---
title: Plan
description: The steps an agent plans to take, and how far it is.
---

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import circleIcon from '@material-symbols/svg-600/rounded/circle.svg?raw';
  import radioButtonCheckedIcon from '@material-symbols/svg-600/rounded/radio_button_checked.svg?raw';
  import routeIcon from '@material-symbols/svg-600/rounded/route.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const steps = [
    'Update the dependencies',
    'Replace export let with $props',
    'Turn slots into snippets',
    'Run the type checker',
  ];

  let done = $state(steps.length);
  const running = $derived(done < steps.length);

  async function replay() {
    for (done = 0; done < steps.length; done += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1200));
    }
  }
</script>

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Move the dialog components to Svelte 5.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        <Trace.Collapsible open>
          <Trace.CollapsibleTrigger>
            <Trace.Line status={running ? 'running' : undefined}>
              <Trace.Icon><Icon icon={routeIcon} /></Trace.Icon>
              <Trace.Title>Plan: move to Svelte 5</Trace.Title>
              <Trace.Description>{done} of {steps.length} done</Trace.Description>
            </Trace.Line>
          </Trace.CollapsibleTrigger>
          <Trace.CollapsibleContent>
            <Trace.Root>
              {#each steps as step, index (step)}
                <Trace.Line
                  status={index === done ? 'running' : index > done ? 'pending' : undefined}
                >
                  <Trace.Icon>
                    <Icon
                      icon={
                        index < done
                          ? checkCircleIcon
                          : index === done
                            ? radioButtonCheckedIcon
                            : circleIcon
                      }
                    />
                  </Trace.Icon>
                  <Trace.Title>{step}</Trace.Title>
                </Trace.Line>
              {/each}
            </Trace.Root>
          </Trace.CollapsibleContent>
        </Trace.Collapsible>
      </Trace.Root>
      {#if !running}
        <p>Dialog and Alert dialog use runes now. The type checker passes.</p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if !running}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

Use a plan when the agent knows every step before it starts. When the steps come from the work itself, use a [Task](/docs/ai-elements/task).

## Installation

Add the [Trace](/docs/components/trace) component. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

```svelte
<Trace.Root>
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="running">
        <Trace.Title>Plan: move to Svelte 5</Trace.Title>
        <Trace.Description>1 of 3 done</Trace.Description>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        <Trace.Line>
          <Trace.Title>Update the dependencies</Trace.Title>
        </Trace.Line>
        <Trace.Line status="running">
          <Trace.Title>Turn slots into snippets</Trace.Title>
        </Trace.Line>
        <Trace.Line status="pending">
          <Trace.Title>Run the type checker</Trace.Title>
        </Trace.Line>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

## Description

Put a description above the steps, inside `Trace.CollapsibleContent`.

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import circleIcon from '@material-symbols/svg-600/rounded/circle.svg?raw';
  import routeIcon from '@material-symbols/svg-600/rounded/route.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const steps = [
    'Add a dark variant to the theme tokens',
    'Read the theme from a cookie on the server',
    'Add a toggle to the settings page',
    'Check contrast on the charts',
  ];
</script>

<Trace.Root class="max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={routeIcon} />
        </Trace.Icon>
        <Trace.Title>Plan: add dark mode</Trace.Title>
        <Trace.Description>1 of {steps.length} done</Trace.Description>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent class="flex flex-col gap-3">
      <p>
        Store the theme in a cookie so the server renders the right one and the page does not flash
        on load.
      </p>
      <Trace.Root>
        {#each steps as step, index (index)}
          <Trace.Line status={index > 0 ? 'pending' : undefined}>
            <Trace.Icon>
              {#if index === 0}
                <Icon icon={checkCircleIcon} />
              {:else}
                <Icon icon={circleIcon} />
              {/if}
            </Trace.Icon>
            <Trace.Title>{step}</Trace.Title>
          </Trace.Line>
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```
