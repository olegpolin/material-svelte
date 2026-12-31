---
title: Model Selector
description: Menus that pick the model and how long it thinks.
---

```svelte run
<script lang="ts">
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';

  const models = ['Fast', 'Thinking', 'Pro'];
  const efforts = ['Low', 'Medium', 'High'];

  let model = $state('Fast');
  let effort = $state('Medium');
</script>

<InputGroup.Root class="max-w-lg rounded-2xl">
  <InputGroup.Textarea aria-label="Message" placeholder="Ask the agent to change your code" />
  <InputGroup.Addon align="block-end">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <InputGroup.Button {...props} aria-label="Model: {model}">
            {model}
            <Icon icon={keyboardArrowDownIcon} />
          </InputGroup.Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" class="w-48">
        <DropdownMenu.RadioGroup bind:value={model}>
          <DropdownMenu.Label>Model</DropdownMenu.Label>
          {#each models as name (name)}
            <DropdownMenu.RadioItem value={name} closeOnSelect>{name}</DropdownMenu.RadioItem>
          {/each}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <InputGroup.Button {...props} aria-label="Effort: {effort}">
            {effort}
            <Icon icon={keyboardArrowDownIcon} />
          </InputGroup.Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="start" class="w-36">
        <DropdownMenu.RadioGroup bind:value={effort}>
          <DropdownMenu.Label>Effort</DropdownMenu.Label>
          {#each efforts as name (name)}
            <DropdownMenu.RadioItem value={name} closeOnSelect>{name}</DropdownMenu.RadioItem>
          {/each}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
    <InputGroup.Button variant="filled" size="icon-sm" aria-label="Send" class="ms-auto" disabled>
      <Icon icon={arrowUpwardIcon} />
    </InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Installation

Add the [Dropdown Menu](/docs/components/dropdown-menu) and [Input Group](/docs/components/input-group) components.

## Usage

```svelte
<DropdownMenu.Root>
  <DropdownMenu.Trigger>
    {#snippet child({ props })}
      <InputGroup.Button {...props} aria-label="Model: {model}">
        {model}
        <Icon icon={keyboardArrowDownIcon} />
      </InputGroup.Button>
    {/snippet}
  </DropdownMenu.Trigger>
  <DropdownMenu.Content align="start">
    <DropdownMenu.RadioGroup bind:value={model}>
      <DropdownMenu.RadioItem value="Fast" closeOnSelect>Fast</DropdownMenu.RadioItem>
      <DropdownMenu.RadioItem value="Pro" closeOnSelect>Pro</DropdownMenu.RadioItem>
    </DropdownMenu.RadioGroup>
  </DropdownMenu.Content>
</DropdownMenu.Root>
```
