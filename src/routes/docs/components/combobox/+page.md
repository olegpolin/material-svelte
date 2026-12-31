---
title: Combobox
description: Autocomplete input and command palette with a list of suggestions.
material: https://m3.material.io/components/menus/overview
---

```svelte run
<script lang="ts">
  import arrowDropDownIcon from '@material-symbols/svg-600/rounded/arrow_drop_down.svg?raw';
  import { tick } from 'svelte';
  import * as Command from '#lib/components/ui/command/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { textFieldVariants } from '#lib/components/ui/input/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { cn } from '#lib/utils.js';

  const frameworks = ['SvelteKit', 'Next.js', 'Nuxt', 'Remix', 'Astro'];

  let open = $state(false);
  let value = $state('');
  let triggerRef = $state<HTMLButtonElement>(null!);

  // Move the focus back to the trigger, so that the keyboard can be used for the rest of the form.
  function select(newValue: string) {
    value = newValue;
    open = false;
    tick().then(() => triggerRef.focus());
  }
</script>

<Popover.Root bind:open>
  <Popover.Trigger
    bind:ref={triggerRef}
    role="combobox"
    aria-label="Framework"
    class={cn(
      textFieldVariants(),
      'flex h-14 w-64 cursor-pointer items-center justify-between gap-4 px-4 focus-ring disabled:cursor-default',
    )}
  >
    {value || 'Select a framework'}
    <Icon icon={arrowDropDownIcon} />
  </Popover.Trigger>
  <Popover.Content class="w-(--bits-popover-anchor-width) p-0">
    <Command.Root>
      <Command.Input placeholder="Search" />
      <Command.List>
        <Command.Empty>No results found.</Command.Empty>
        <Command.Group>
          {#each frameworks as framework (framework)}
            <Command.Item
              value={framework}
              data-checked={value === framework}
              onSelect={() => select(framework)}
            >
              {framework}
            </Command.Item>
          {/each}
        </Command.Group>
      </Command.List>
    </Command.Root>
  </Popover.Content>
</Popover.Root>
```

## Installation

The combobox is built with other components. Install [Popover](/docs/components/popover#installation), [Command](/docs/components/command#installation) and [Input](/docs/components/input#installation).

## Groups

Use `Command.Group` and `Command.Separator` to group items.

```svelte run
<script lang="ts">
  import arrowDropDownIcon from '@material-symbols/svg-600/rounded/arrow_drop_down.svg?raw';
  import { tick } from 'svelte';
  import * as Command from '#lib/components/ui/command/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { textFieldVariants } from '#lib/components/ui/input/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { cn } from '#lib/utils.js';

  const groups = [
    { title: 'Americas', zones: ['New York', 'Los Angeles', 'São Paulo'] },
    { title: 'Europe', zones: ['London', 'Paris', 'Berlin'] },
    { title: 'Asia', zones: ['Tokyo', 'Singapore', 'Dubai'] },
  ];

  let open = $state(false);
  let value = $state('');
  let triggerRef = $state<HTMLButtonElement>(null!);

  // Move the focus back to the trigger, so that the keyboard can be used for the rest of the form.
  function select(newValue: string) {
    value = newValue;
    open = false;
    tick().then(() => triggerRef.focus());
  }
</script>

<Popover.Root bind:open>
  <Popover.Trigger
    bind:ref={triggerRef}
    role="combobox"
    aria-label="Timezone"
    class={cn(
      textFieldVariants(),
      'flex h-14 w-64 cursor-pointer items-center justify-between gap-4 px-4 focus-ring disabled:cursor-default',
    )}
  >
    {value || 'Select a timezone'}
    <Icon icon={arrowDropDownIcon} />
  </Popover.Trigger>
  <Popover.Content class="w-(--bits-popover-anchor-width) p-0">
    <Command.Root>
      <Command.Input placeholder="Search" />
      <Command.List>
        <Command.Empty>No results found.</Command.Empty>
        {#each groups as { title, zones }, i (title)}
          {#if i > 0}
            <Command.Separator />
          {/if}
          <Command.Group heading={title}>
            {#each zones as zone (zone)}
              <Command.Item
                value={zone}
                data-checked={value === zone}
                onSelect={() => select(zone)}
              >
                {zone}
              </Command.Item>
            {/each}
          </Command.Group>
        {/each}
      </Command.List>
    </Command.Root>
  </Popover.Content>
</Popover.Root>
```

## Custom items

You can put any content in a `Command.Item`.

```svelte run
<script lang="ts">
  import arrowDropDownIcon from '@material-symbols/svg-600/rounded/arrow_drop_down.svg?raw';
  import { tick } from 'svelte';
  import * as Command from '#lib/components/ui/command/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { textFieldVariants } from '#lib/components/ui/input/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { cn } from '#lib/utils.js';

  const countries = [
    { name: 'Argentina', continent: 'South America' },
    { name: 'Australia', continent: 'Oceania' },
    { name: 'Canada', continent: 'North America' },
    { name: 'Germany', continent: 'Europe' },
    { name: 'Japan', continent: 'Asia' },
    { name: 'Kenya', continent: 'Africa' },
  ];

  let open = $state(false);
  let value = $state('');
  let triggerRef = $state<HTMLButtonElement>(null!);

  // Move the focus back to the trigger, so that the keyboard can be used for the rest of the form.
  function select(newValue: string) {
    value = newValue;
    open = false;
    tick().then(() => triggerRef.focus());
  }
</script>

<Popover.Root bind:open>
  <Popover.Trigger
    bind:ref={triggerRef}
    role="combobox"
    aria-label="Country"
    class={cn(
      textFieldVariants(),
      'flex h-14 w-64 cursor-pointer items-center justify-between gap-4 px-4 focus-ring disabled:cursor-default',
    )}
  >
    {value || 'Select a country'}
    <Icon icon={arrowDropDownIcon} />
  </Popover.Trigger>
  <Popover.Content class="w-(--bits-popover-anchor-width) p-0">
    <Command.Root>
      <Command.Input placeholder="Search" />
      <Command.List>
        <Command.Empty>No results found.</Command.Empty>
        <Command.Group>
          {#each countries as { name, continent } (name)}
            <Command.Item
              value={name}
              keywords={[continent]}
              data-checked={value === name}
              onSelect={() => select(name)}
            >
              <div>
                {name}
                <p>{continent}</p>
              </div>
            </Command.Item>
          {/each}
        </Command.Group>
      </Command.List>
    </Command.Root>
  </Popover.Content>
</Popover.Root>
```

## Invalid

Use the `aria-invalid` attribute to mark the combobox as invalid.

```svelte run
<script lang="ts">
  import arrowDropDownIcon from '@material-symbols/svg-600/rounded/arrow_drop_down.svg?raw';
  import { tick } from 'svelte';
  import * as Command from '#lib/components/ui/command/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { textFieldVariants } from '#lib/components/ui/input/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { cn } from '#lib/utils.js';

  const frameworks = ['SvelteKit', 'Next.js', 'Nuxt', 'Remix', 'Astro'];

  let open = $state(false);
  let value = $state('');
  let triggerRef = $state<HTMLButtonElement>(null!);

  // Move the focus back to the trigger, so that the keyboard can be used for the rest of the form.
  function select(newValue: string) {
    value = newValue;
    open = false;
    tick().then(() => triggerRef.focus());
  }
</script>

<Popover.Root bind:open>
  <Popover.Trigger
    bind:ref={triggerRef}
    role="combobox"
    aria-label="Framework"
    aria-invalid
    class={cn(
      textFieldVariants(),
      'flex h-14 w-64 cursor-pointer items-center justify-between gap-4 px-4 focus-ring disabled:cursor-default',
    )}
  >
    {value || 'Select a framework'}
    <Icon icon={arrowDropDownIcon} />
  </Popover.Trigger>
  <Popover.Content class="w-(--bits-popover-anchor-width) p-0">
    <Command.Root>
      <Command.Input placeholder="Search" />
      <Command.List>
        <Command.Empty>No results found.</Command.Empty>
        <Command.Group>
          {#each frameworks as framework (framework)}
            <Command.Item
              value={framework}
              data-checked={value === framework}
              onSelect={() => select(framework)}
            >
              {framework}
            </Command.Item>
          {/each}
        </Command.Group>
      </Command.List>
    </Command.Root>
  </Popover.Content>
</Popover.Root>
```

## Disabled

Use the `disabled` prop on the trigger to disable the combobox.

```svelte run
<script lang="ts">
  import arrowDropDownIcon from '@material-symbols/svg-600/rounded/arrow_drop_down.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { textFieldVariants } from '#lib/components/ui/input/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { cn } from '#lib/utils.js';
</script>

<Popover.Root>
  <Popover.Trigger
    role="combobox"
    aria-label="Framework"
    disabled
    class={cn(
      textFieldVariants(),
      'flex h-14 w-64 cursor-pointer items-center justify-between gap-4 px-4 focus-ring disabled:cursor-default',
    )}
  >
    Select a framework
    <Icon icon={arrowDropDownIcon} />
  </Popover.Trigger>
</Popover.Root>
```

## Button

The trigger can be any component. Use the `child` snippet to open the list from a button.

```svelte run
<script lang="ts">
  import { tick } from 'svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Command from '#lib/components/ui/command/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  const frameworks = ['SvelteKit', 'Next.js', 'Nuxt', 'Remix', 'Astro'];

  let open = $state(false);
  let value = $state('');
  let triggerRef = $state<HTMLButtonElement>(null!);

  // Move the focus back to the trigger, so that the keyboard can be used for the rest of the form.
  function select(newValue: string) {
    value = newValue;
    open = false;
    tick().then(() => triggerRef.focus());
  }
</script>

<Popover.Root bind:open>
  <Popover.Trigger bind:ref={triggerRef}>
    {#snippet child({ props })}
      <Button variant="tonal" {...props}>{value || 'Set framework'}</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-64 p-0" align="start">
    <Command.Root>
      <Command.Input placeholder="Search" />
      <Command.List>
        <Command.Empty>No results found.</Command.Empty>
        <Command.Group>
          {#each frameworks as framework (framework)}
            <Command.Item
              value={framework}
              data-checked={value === framework}
              onSelect={() => select(framework)}
            >
              {framework}
            </Command.Item>
          {/each}
        </Command.Group>
      </Command.List>
    </Command.Root>
  </Popover.Content>
</Popover.Root>
```
