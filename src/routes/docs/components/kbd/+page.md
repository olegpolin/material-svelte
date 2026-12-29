---
title: Kbd
description: Used to display textual user input from keyboard.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<div class="flex flex-col items-center gap-4">
  <Kbd.Group>
    <Kbd.Root>⌘</Kbd.Root>
    <Kbd.Root>⇧</Kbd.Root>
    <Kbd.Root>⌥</Kbd.Root>
    <Kbd.Root>⌃</Kbd.Root>
  </Kbd.Group>
  <Kbd.Group>
    <Kbd.Root>Ctrl</Kbd.Root>
    <span>+</span>
    <Kbd.Root>B</Kbd.Root>
  </Kbd.Group>
</div>
```

## Installation

<InstallCommand name="kbd" />

## Usage

```svelte
<script lang="ts">
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<Kbd.Root>Ctrl</Kbd.Root>
```

## Group

Use `Kbd.Group` to keep the keys of a shortcut together.

```svelte run
<script lang="ts">
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<p class="type-body-md text-on-surface-variant">
  Press
  <Kbd.Group>
    <Kbd.Root>Ctrl</Kbd.Root>
    <Kbd.Root>K</Kbd.Root>
  </Kbd.Group>
  to open the command palette
</p>
```

## Button

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button>Send <Kbd.Root>⏎</Kbd.Root></Button>
  <Button variant="outlined">Cancel <Kbd.Root>Esc</Kbd.Root></Button>
</div>
```

## Tooltip

```svelte run
<script lang="ts">
  import printIcon from '@material-symbols/svg-600/rounded/print.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Kbd from '#lib/components/ui/kbd/index.js';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        <Button {...props} variant="tonal" size="icon-sm" aria-label="Print">
          <Icon icon={printIcon} />
        </Button>
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content>
      Print
      <Kbd.Group>
        <Kbd.Root>Ctrl</Kbd.Root>
        <Kbd.Root>P</Kbd.Root>
      </Kbd.Group>
    </Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
```

## Input group

```svelte run
<script lang="ts">
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Kbd from '#lib/components/ui/kbd/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input label="Search" type="search" />
  <InputGroup.Addon><Icon icon={searchIcon} /></InputGroup.Addon>
  <InputGroup.Addon align="inline-end">
    <Kbd.Root>Ctrl</Kbd.Root>
    <Kbd.Root>K</Kbd.Root>
  </InputGroup.Addon>
</InputGroup.Root>
```
