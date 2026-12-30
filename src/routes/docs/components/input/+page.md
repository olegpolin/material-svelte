---
title: Input
description: A text input component for forms and user data entry with built-in styling and accessibility features.
material: https://m3.material.io/components/text-fields/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Input label="Email" type="email" class="max-w-xs" />
```

## Installation

<InstallCommand name="input" />

## Usage

```svelte
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Input label="Email" type="email" />
```

## Variant

The default is `filled`. Use `outlined` when the background is too similar to the color of the filled field, such as on a filled card. Don't mix both in one form.

```svelte run
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<div class="grid w-full max-w-lg gap-5 sm:grid-cols-2">
  <Input label="Filled" />
  <Input variant="outlined" label="Outlined" />
  <Input label="Filled" value="Input" />
  <Input variant="outlined" label="Outlined" value="Input" />
</div>
```

## Placeholder

With a `label`, the placeholder shows when the field is focused. Without one, give the input a `Field.Label` or an `aria-label`.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Group class="max-w-xs">
  <Input label="Website" type="url" placeholder="https://example.com" />
  <Input type="search" placeholder="Search" aria-label="Search" />
</Field.Group>
```

## Field

Use `Field.Description` for the supporting text.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Field class="max-w-xs">
  <Input label="Username" autocomplete="off" aria-describedby="input-username-help" />
  <Field.Description id="input-username-help">Choose a unique username.</Field.Description>
</Field.Field>
```

## Field group

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Group class="max-w-xs">
  <Input label="Name" />
  <Input label="Email" type="email" />
  <Field.Field orientation="horizontal" class="justify-end gap-2">
    <Button type="reset" variant="text">Reset</Button>
    <Button type="submit">Submit</Button>
  </Field.Field>
</Field.Group>
```

## Disabled

```svelte run
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<div class="grid w-full max-w-lg gap-5 sm:grid-cols-2">
  <Input label="Email" value="ana@example.com" disabled />
  <Input variant="outlined" label="Email" value="ana@example.com" disabled />
</div>
```

## Invalid

Set `aria-invalid` on the input and `data-invalid` on the field.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<div class="grid w-full max-w-lg gap-5 sm:grid-cols-2">
  <Field.Field data-invalid>
    <Input label="Email" value="ana@example" aria-invalid aria-describedby="filled-error" />
    <Field.Error id="filled-error">Enter a valid email address.</Field.Error>
  </Field.Field>
  <Field.Field data-invalid>
    <Input
      variant="outlined"
      label="Email"
      value="ana@example"
      aria-invalid
      aria-describedby="outlined-error"
    />
    <Field.Error id="outlined-error">Enter a valid email address.</Field.Error>
  </Field.Field>
</div>
```

## File

```svelte run
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Input type="file" label="Picture" class="max-w-xs" />
```

## Grid

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Group class="grid max-w-sm grid-cols-2 gap-5">
  <Input label="First name" />
  <Input label="Last name" />
</Field.Group>
```

## Connected

Connect up to three related fields with a small gap and small inner corners.

```svelte run
<script lang="ts">
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<div class="grid w-full max-w-xs grid-cols-2 gap-0.5">
  <Input label="Card number" class="col-span-2 rounded-b-xs" />
  <Input label="Expiry date" class="rounded-xs rounded-es-lg" />
  <Input label="CVC" class="rounded-xs rounded-ee-lg" />
</div>
```

## Required

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Field class="max-w-xs">
  <Input label="Name*" required aria-describedby="required-help" />
  <Field.Description id="required-help">*Required</Field.Description>
</Field.Field>
```

## Input Group

To add icons, text, or buttons inside the field, use [Input Group](/docs/components/input-group).

```svelte run
<script lang="ts">
  import mailIcon from '@material-symbols/svg-600/rounded/mail.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
</script>

<InputGroup.Root class="max-w-xs">
  <InputGroup.Input label="Email" type="email" />
  <InputGroup.Addon>
    <Icon icon={mailIcon} />
  </InputGroup.Addon>
</InputGroup.Root>
```

## Form

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Select from '#lib/components/ui/select/index.js';

  const countries = [
    { value: 'us', label: 'United States' },
    { value: 'uk', label: 'United Kingdom' },
    { value: 'ca', label: 'Canada' },
  ];

  let country = $state('us');
</script>

<form class="w-full max-w-sm">
  <Field.Group>
    <Input label="Name" autocomplete="name" required />
    <Field.Field>
      <Input label="Email" type="email" autocomplete="email" aria-describedby="form-email-help" />
      <Field.Description id="form-email-help">We never share your email.</Field.Description>
    </Field.Field>
    <div class="grid grid-cols-2 gap-5">
      <Input label="Phone" type="tel" autocomplete="tel" />
      <Select.Root type="single" items={countries} bind:value={country}>
        <Select.Trigger label="Country" class="w-full">
          <Select.Value />
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            {#each countries as item (item.value)}
              <Select.Item value={item.value} label={item.label} />
            {/each}
          </Select.Group>
        </Select.Content>
      </Select.Root>
    </div>
    <Field.Field orientation="horizontal" class="justify-end gap-2">
      <Button type="button" variant="text">Cancel</Button>
      <Button type="submit">Submit</Button>
    </Field.Field>
  </Field.Group>
</form>
```
