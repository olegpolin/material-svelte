---
title: Prompt Input
description: A message field with attachments and a send button.
---

```svelte run
<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import arrowUpwardIcon from '@material-symbols/svg-600/rounded/arrow_upward.svg?raw';
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import * as Attachment from '#lib/components/ui/attachment/index.js';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';

  const models = ['Fast', 'Thinking', 'Pro'];

  let text = $state('');
  let names = $state(['login-form.svelte']);
  let model = $state('Fast');
  let form = $state<HTMLFormElement>();
  let input = $state<HTMLInputElement>();
  const canSend = $derived(text.trim().length > 0);

  function onsubmit(event: SubmitEvent) {
    event.preventDefault();
    if (!canSend) return;

    text = '';
    names = [];
  }
</script>

<form bind:this={form} class="w-full max-w-lg" {onsubmit}>
  <input
    bind:this={input}
    type="file"
    multiple
    hidden
    onchange={(event) => {
      const added = Array.from(event.currentTarget.files ?? [], (file) => file.name);
      names = [...new Set([...names, ...added])];
    }}
  />
  <InputGroup.Root class="rounded-2xl">
    {#if names.length > 0}
      <InputGroup.Addon align="block-start" class="flex-wrap">
        {#each names as name (name)}
          <Attachment.Root size="sm">
            <Attachment.Media><Icon icon={descriptionIcon} /></Attachment.Media>
            <Attachment.Content><Attachment.Title>{name}</Attachment.Title></Attachment.Content>
            <Attachment.Actions>
              <Attachment.Action
                aria-label="Remove {name}"
                onclick={() => (names = names.filter((other) => other !== name))}
              >
                <Icon icon={closeIcon} />
              </Attachment.Action>
            </Attachment.Actions>
          </Attachment.Root>
        {/each}
      </InputGroup.Addon>
    {/if}
    <InputGroup.Textarea
      bind:value={text}
      aria-label="Message"
      placeholder="Ask the agent to change your code"
      onkeydown={(event) => {
        if (event.key === 'Enter' && !event.shiftKey) {
          event.preventDefault();
          form?.requestSubmit();
        }
      }}
    />
    <InputGroup.Addon align="block-end">
      <InputGroup.Button size="icon-sm" aria-label="Attach files" onclick={() => input?.click()}>
        <Icon icon={addIcon} />
      </InputGroup.Button>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          {#snippet child({ props })}
            <InputGroup.Button {...props} class="ms-auto" aria-label="Model: {model}">
              {model}
              <Icon icon={keyboardArrowDownIcon} />
            </InputGroup.Button>
          {/snippet}
        </DropdownMenu.Trigger>
        <DropdownMenu.Content align="end" class="w-48">
          <DropdownMenu.RadioGroup bind:value={model}>
            {#each models as name (name)}
              <DropdownMenu.RadioItem value={name} closeOnSelect>{name}</DropdownMenu.RadioItem>
            {/each}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Root>
      <InputGroup.Button
        type="submit"
        variant="filled"
        size="icon-sm"
        aria-label="Send"
        disabled={!canSend}
      >
        <Icon icon={arrowUpwardIcon} />
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</form>
```

## Installation

Add the [Input Group](/docs/components/input-group), [Attachment](/docs/components/attachment) and [Dropdown Menu](/docs/components/dropdown-menu) components.

## Usage

```svelte
<InputGroup.Root>
  <InputGroup.Textarea bind:value={text} aria-label="Message" placeholder="Ask the agent" />
  <InputGroup.Addon align="block-end">
    <InputGroup.Button
      type="submit"
      variant="filled"
      size="icon-sm"
      aria-label="Send"
      class="ms-auto"
    >
      <Icon icon={arrowUpwardIcon} />
    </InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Attachments

The add button opens a hidden file input. Show each file as an [Attachment](/docs/components/attachment) in an addon with `align="block-start"`.

## Keyboard

Enter sends the message and Shift+Enter adds a new line.

```svelte
<InputGroup.Textarea
  onkeydown={(event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      form?.requestSubmit();
    }
  }}
/>
```
