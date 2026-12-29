---
title: Input Group
description: Add addons, buttons, and helper content to inputs.
material: https://m3.material.io/components/text-fields/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input label="Search" type="search" />
  <InputGroup.Addon>
    <Icon icon={searchIcon} />
  </InputGroup.Addon>
</InputGroup.Root>
```

## Installation

<InstallCommand name="input-group" />

## Usage

```svelte
<script lang="ts">
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root>
  <InputGroup.Input label="Search" />
  <InputGroup.Addon>
    <Icon icon={searchIcon} />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">
    <InputGroup.Button>Search</InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Align

Use the `align` prop on `InputGroup.Addon` to position it. Keep the addon after the input in the markup, so that the input gets the focus first.

### inline-start

The default.

```svelte run
<script lang="ts">
  import mailIcon from '@material-symbols/svg-600/rounded/mail.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input label="Email" type="email" />
  <InputGroup.Addon align="inline-start">
    <Icon icon={mailIcon} />
  </InputGroup.Addon>
</InputGroup.Root>
```

### inline-end

```svelte run
<script lang="ts">
  import visibilityOffIcon from '@material-symbols/svg-600/rounded/visibility_off.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input label="Password" type="password" />
  <InputGroup.Addon align="inline-end">
    <Icon icon={visibilityOffIcon} />
  </InputGroup.Addon>
</InputGroup.Root>
```

### block-start

```svelte run
<script lang="ts">
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-sm">
  <InputGroup.Textarea placeholder="Write a note" aria-label="Note" class="min-h-24" />
  <InputGroup.Addon align="block-start">
    <Icon icon={descriptionIcon} />
    <InputGroup.Text>notes.md</InputGroup.Text>
  </InputGroup.Addon>
</InputGroup.Root>
```

### block-end

```svelte run
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';

  let value = $state('');
</script>

<InputGroup.Root class="max-w-sm">
  <InputGroup.Textarea
    bind:value
    placeholder="Write a comment"
    aria-label="Comment"
    class="min-h-24"
    maxlength={280}
  />
  <InputGroup.Addon align="block-end">
    <InputGroup.Text class="ps-2">{value.length}/280</InputGroup.Text>
    <InputGroup.Button variant="filled" class="ms-auto">Post</InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Variant

```svelte run
<script lang="ts">
  import locationOnIcon from '@material-symbols/svg-600/rounded/location_on.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root variant="outlined" class="max-w-xs">
  <InputGroup.Input label="Location" />
  <InputGroup.Addon>
    <Icon icon={locationOnIcon} />
  </InputGroup.Addon>
</InputGroup.Root>
```

## Text

Show a prefix or a suffix, such as a currency or a unit.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Group class="max-w-xs">
  <InputGroup.Root>
    <InputGroup.Input label="Price" inputmode="decimal" />
    <InputGroup.Addon>
      <InputGroup.Text>$</InputGroup.Text>
    </InputGroup.Addon>
    <InputGroup.Addon align="inline-end">
      <InputGroup.Text>USD</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input placeholder="example.com" aria-label="Website" />
    <InputGroup.Addon>
      <InputGroup.Text>https://</InputGroup.Text>
    </InputGroup.Addon>
  </InputGroup.Root>
</Field.Group>
```

## Button

```svelte run
<script lang="ts">
  import cancelIcon from '@material-symbols/svg-600/rounded/cancel.svg?raw';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';

  let city = $state('Lisbon');
</script>

<Field.Group class="max-w-xs">
  <InputGroup.Root>
    <InputGroup.Input label="City" bind:value={city} />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Button size="icon-sm" aria-label="Clear" onclick={() => (city = '')}>
        <Icon icon={cancelIcon} />
      </InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
  <InputGroup.Root>
    <InputGroup.Input label="Promo code" />
    <InputGroup.Addon align="inline-end">
      <InputGroup.Button>Apply</InputGroup.Button>
    </InputGroup.Addon>
  </InputGroup.Root>
</Field.Group>
```

## Kbd

```svelte run
<script lang="ts">
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Kbd } from '#lib/components/ui/kbd/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input placeholder="Search" aria-label="Search" />
  <InputGroup.Addon>
    <Icon icon={searchIcon} />
  </InputGroup.Addon>
  <InputGroup.Addon align="inline-end">
    <Kbd>⌘K</Kbd>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Dropdown

```svelte run
<script lang="ts">
  import moreVertIcon from '@material-symbols/svg-600/rounded/more_vert.svg?raw';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input label="File name" />
  <InputGroup.Addon align="inline-end">
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <InputGroup.Button {...props} size="icon-sm" aria-label="More options">
            <Icon icon={moreVertIcon} />
          </InputGroup.Button>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content align="end">
        <DropdownMenu.Item>Rename</DropdownMenu.Item>
        <DropdownMenu.Item>Copy path</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Spinner

```svelte run
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input label="Username" value="ana.silva" />
  <InputGroup.Addon align="inline-end">
    <Spinner />
  </InputGroup.Addon>
</InputGroup.Root>
```

## Textarea

```svelte run
<script lang="ts">
  import sendIcon from '@material-symbols/svg-600/rounded/send.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-sm">
  <InputGroup.Textarea label="Message" />
  <InputGroup.Addon align="inline-end">
    <InputGroup.Button size="icon-sm" aria-label="Send">
      <Icon icon={sendIcon} />
    </InputGroup.Button>
  </InputGroup.Addon>
</InputGroup.Root>
```

## Custom Input

Add `data-slot="input-group-control"` to your own element to use it in the group.

```svelte run
<script lang="ts">
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <textarea
    data-slot="input-group-control"
    class="field-sizing-content min-h-14 w-full resize-none bg-transparent px-4 py-4 outline-none"
    placeholder="A plain textarea"
    aria-label="Custom input"
  ></textarea>
</InputGroup.Root>
```

## Disabled

```svelte run
<script lang="ts">
  import mailIcon from '@material-symbols/svg-600/rounded/mail.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input label="Email" value="ana@example.com" disabled />
  <InputGroup.Addon>
    <Icon icon={mailIcon} />
  </InputGroup.Addon>
</InputGroup.Root>
```

## Invalid

Set `aria-invalid` on the input. Material recommends an error icon at the end.

```svelte run
<script lang="ts">
  import errorIcon from '@material-symbols/svg-600/rounded/error.svg?raw';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<Field.Field class="max-w-xs" data-invalid>
  <InputGroup.Root>
    <InputGroup.Input
      label="Email"
      value="ana@example"
      aria-invalid
      aria-describedby="group-error"
    />
    <InputGroup.Addon align="inline-end">
      <Icon icon={errorIcon} />
    </InputGroup.Addon>
  </InputGroup.Root>
  <Field.Error id="group-error">Enter a valid email address.</Field.Error>
</Field.Field>
```
