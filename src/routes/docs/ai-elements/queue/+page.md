---
title: Queue
description: An agent's to-do list, split into what is left and what is done.
---

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import checklistIcon from '@material-symbols/svg-600/rounded/checklist.svg?raw';
  import circleIcon from '@material-symbols/svg-600/rounded/circle.svg?raw';
  import formatListBulletedIcon from '@material-symbols/svg-600/rounded/format_list_bulleted.svg?raw';
  import radioButtonCheckedIcon from '@material-symbols/svg-600/rounded/radio_button_checked.svg?raw';
  import * as Bubble from '#lib/components/ui/bubble/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Message from '#lib/components/ui/message/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  const todos = [
    'Add dark colors to the theme',
    'Read the theme from a cookie',
    'Add a toggle to the settings page',
    'Check contrast on the charts',
  ];

  let done = $state(2);
  let running = $state(false);

  async function replay() {
    running = true;

    for (done = 0; done < todos.length; done += 1) {
      await new Promise((resolve) => setTimeout(resolve, 1400));
    }

    running = false;
  }
</script>

{#snippet section(title: string, icon: string, items: string[], completed: boolean)}
  {#if items.length > 0}
    <Trace.Collapsible open>
      <Trace.CollapsibleTrigger>
        <Trace.Line>
          <Trace.Icon><Icon {icon} /></Trace.Icon>
          <Trace.Title>{items.length} {title}</Trace.Title>
        </Trace.Line>
      </Trace.CollapsibleTrigger>
      <Trace.CollapsibleContent>
        <Trace.Root>
          {#each items as todo, index (todo)}
            {const current = $derived(!completed && index === 0)}
            <Trace.Line status={current && running ? 'running' : undefined}>
              <Trace.Icon>
                <Icon
                  icon={completed ? checkCircleIcon : current ? radioButtonCheckedIcon : circleIcon}
                />
              </Trace.Icon>
              <Trace.Title>{todo}</Trace.Title>
            </Trace.Line>
          {/each}
        </Trace.Root>
      </Trace.CollapsibleContent>
    </Trace.Collapsible>
  {/if}
{/snippet}

<div class="flex min-h-72 w-full max-w-sm flex-col gap-4">
  <Message.Root align="end">
    <Message.Content>
      <Bubble.Root variant="tonal">
        <Bubble.Content>Add dark mode to the settings page.</Bubble.Content>
      </Bubble.Root>
    </Message.Content>
  </Message.Root>
  <Message.Root>
    <Message.Content class="gap-4">
      <Trace.Root>
        {@render section('to do', formatListBulletedIcon, todos.slice(done), false)}
        {@render section('completed', checklistIcon, todos.slice(0, done), true)}
      </Trace.Root>
      {#if done === todos.length}
        <p>Dark mode is in. The toggle is under Settings, Appearance.</p>
      {/if}
    </Message.Content>
  </Message.Root>
  {#if !running}
    <Button variant="outlined" size="sm" class="mt-auto self-start" onclick={replay}>Replay</Button>
  {/if}
</div>
```

## Installation

Add the [Trace](/docs/components/trace) component. The examples also use [Bubble](/docs/components/bubble), [Button](/docs/components/button) and [Message](/docs/components/message).

## Usage

Use one `Trace.Collapsible` for each section.

```svelte
<Trace.Root>
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Title>2 to do</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        <Trace.Line status="running">
          <Trace.Title>Add a toggle to the settings page</Trace.Title>
        </Trace.Line>
        <Trace.Line>
          <Trace.Title>Check contrast on the charts</Trace.Title>
        </Trace.Line>
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```

Set `status="running"` on the current item only while the agent works.

## Descriptions

An item with a description is a `Trace.Collapsible`. An item without one is a `Trace.Line`.

```svelte run
<script lang="ts">
  import checkCircleIcon from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import checklistIcon from '@material-symbols/svg-600/rounded/checklist.svg?raw';
  import circleIcon from '@material-symbols/svg-600/rounded/circle.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Trace from '#lib/components/ui/trace/index.js';

  type Todo = { title: string; description?: string; done: boolean };

  const todos: Todo[] = [
    {
      title: 'Write the migration guide',
      description: 'Cover the renamed props and the new data attributes.',
      done: true,
    },
    { title: 'Add a changeset', done: true },
    {
      title: 'Fix the focus ring on the select trigger',
      description: 'It is clipped by overflow-hidden on the field.',
      done: false,
    },
    { title: 'Update the registry snapshots', done: false },
    {
      title: 'Add tests for the combobox',
      description: 'Typing, clearing and keyboard selection.',
      done: false,
    },
  ];

  const pending = todos.filter((todo) => !todo.done);
  const completed = todos.filter((todo) => todo.done);
</script>

{#snippet todoRow(todo: Todo)}
  {#snippet line()}
    <Trace.Line>
      <Trace.Icon>
        {#if todo.done}
          <Icon icon={checkCircleIcon} />
        {:else}
          <Icon icon={circleIcon} />
        {/if}
      </Trace.Icon>
      <Trace.Title>{todo.title}</Trace.Title>
    </Trace.Line>
  {/snippet}
  {#if !todo.description}
    {@render line()}
  {:else}
    <Trace.Collapsible>
      <Trace.CollapsibleTrigger>{@render line()}</Trace.CollapsibleTrigger>
      <Trace.CollapsibleContent>{todo.description}</Trace.CollapsibleContent>
    </Trace.Collapsible>
  {/if}
{/snippet}

<Trace.Root class="max-w-sm">
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={checklistIcon} />
        </Trace.Icon>
        <Trace.Title>{pending.length} to do</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each pending as todo, index (index)}
          {@render todoRow(todo)}
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Collapsible>
    <Trace.CollapsibleTrigger>
      <Trace.Line>
        <Trace.Icon>
          <Icon icon={checklistIcon} />
        </Trace.Icon>
        <Trace.Title>{completed.length} completed</Trace.Title>
      </Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent>
      <Trace.Root>
        {#each completed as todo, index (index)}
          {@render todoRow(todo)}
        {/each}
      </Trace.Root>
    </Trace.CollapsibleContent>
  </Trace.Collapsible>
</Trace.Root>
```
