---
title: Field
description: Combine labels, controls, and help text to compose accessible form fields and grouped inputs.
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<form class="w-full max-w-md">
  <Field.Set>
    <Field.Legend>Payment method</Field.Legend>
    <Field.Description>All transactions are secure and encrypted.</Field.Description>
    <Field.Group>
      <Input label="Name on card" autocomplete="off" required />
      <Field.Field>
        <Input
          label="Card number"
          inputmode="numeric"
          autocomplete="off"
          aria-describedby="card-help"
          required
        />
        <Field.Description id="card-help">Enter the 16-digit number.</Field.Description>
      </Field.Field>
      <Field.Field orientation="horizontal">
        <Checkbox id="same-address" checked />
        <Field.Label for="same-address">Same as shipping address</Field.Label>
      </Field.Field>
      <Textarea label="Comments" />
      <Field.Field orientation="horizontal" class="justify-end gap-2">
        <Button type="button" variant="text">Cancel</Button>
        <Button type="submit">Submit</Button>
      </Field.Field>
    </Field.Group>
  </Field.Set>
</form>
```

## Installation

<InstallCommand name="field" />

## Usage

```svelte
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<Field.Set>
  <Field.Legend>Profile</Field.Legend>
  <Field.Description>This appears on invoices and emails.</Field.Description>
  <Field.Group>
    <Field.Field>
      <Input label="Full name" aria-describedby="name-help" />
      <Field.Description id="name-help">Your first and last name.</Field.Description>
    </Field.Field>
    <Field.Field orientation="horizontal">
      <Switch id="newsletter" />
      <Field.Label for="newsletter">Subscribe to the newsletter</Field.Label>
    </Field.Field>
  </Field.Group>
</Field.Set>
```

## Anatomy

A field has a label, a control, and optional supporting text:

```svelte
<Field.Field>
  <Field.Label for="input-id">Label</Field.Label>
  <!-- Input, Select, Switch, etc. -->
  <Field.Description>Optional helper text.</Field.Description>
  <Field.Error>Validation message.</Field.Error>
</Field.Field>
```

- `Field.Field` is the core wrapper for a single field.
- `Field.Content` is a column for the label and the description. You don't need it without a description.
- `Field.Group` stacks related fields. Use `Field.Set` with `Field.Legend` to name them.
- Text fields can show the label inside the field with their `label` prop. Then you don't need `Field.Label`.

## Input

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Group class="max-w-xs">
  <Field.Field>
    <Input label="Username" autocomplete="off" aria-describedby="username-help" />
    <Field.Description id="username-help">Choose a unique username.</Field.Description>
  </Field.Field>
  <Field.Field>
    <Field.Label for="field-website">Website</Field.Label>
    <Input id="field-website" type="url" placeholder="https://example.com" />
  </Field.Field>
</Field.Group>
```

## Textarea

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Textarea } from '#lib/components/ui/textarea/index.js';
</script>

<Field.Field class="max-w-xs">
  <Textarea label="Feedback" aria-describedby="feedback-help" />
  <Field.Description id="feedback-help">Share your thoughts about our service.</Field.Description>
</Field.Field>
```

## Select

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as Select from '#lib/components/ui/select/index.js';

  const departments = [
    { value: 'engineering', label: 'Engineering' },
    { value: 'design', label: 'Design' },
    { value: 'marketing', label: 'Marketing' },
  ];

  let value = $state('');
</script>

<Field.Field class="max-w-xs">
  <Select.Root type="single" items={departments} bind:value>
    <Select.Trigger label="Department" aria-describedby="department-help">
      <Select.Value />
    </Select.Trigger>
    <Select.Content>
      <Select.Group>
        {#each departments as department (department.value)}
          <Select.Item value={department.value} label={department.label} />
        {/each}
      </Select.Group>
    </Select.Content>
  </Select.Root>
  <Field.Description id="department-help">Select your department.</Field.Description>
</Field.Field>
```

## Slider

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';

  let value = $state([200, 800]);
</script>

<Field.Field class="max-w-sm">
  <Field.Title>Price range</Field.Title>
  <Field.Description>Set your budget (${value[0]} to ${value[1]}).</Field.Description>
  <Slider
    type="multiple"
    bind:value
    max={1000}
    step={10}
    thumbLabels={['Lowest price', 'Highest price']}
  />
</Field.Field>
```

## Fieldset

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Set class="w-full max-w-sm">
  <Field.Legend>Address</Field.Legend>
  <Field.Description>We need your address to deliver your order.</Field.Description>
  <Field.Group>
    <Input label="Street address" />
    <div class="grid grid-cols-2 gap-5">
      <Input label="City" />
      <Input label="Postal code" />
    </div>
  </Field.Group>
</Field.Set>
```

## Checkbox

```svelte run
<script lang="ts">
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
</script>

<Field.Set class="w-full max-w-xs">
  <Field.Legend variant="label">Show on the desktop</Field.Legend>
  <Field.Group data-slot="checkbox-group">
    <Field.Field orientation="horizontal">
      <Checkbox id="field-disks" checked />
      <Field.Label for="field-disks">Hard disks</Field.Label>
    </Field.Field>
    <Field.Field orientation="horizontal">
      <Checkbox id="field-servers" />
      <Field.Label for="field-servers">Connected servers</Field.Label>
    </Field.Field>
  </Field.Group>
</Field.Set>
```

## Radio

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<Field.Set class="w-full max-w-xs">
  <Field.Legend variant="label">Subscription plan</Field.Legend>
  <RadioGroup.Root value="monthly">
    <Field.Field orientation="horizontal">
      <RadioGroup.Item value="monthly" id="field-monthly" />
      <Field.Label for="field-monthly">Monthly</Field.Label>
    </Field.Field>
    <Field.Field orientation="horizontal">
      <RadioGroup.Item value="yearly" id="field-yearly" />
      <Field.Label for="field-yearly">Yearly</Field.Label>
    </Field.Field>
  </RadioGroup.Root>
</Field.Set>
```

## Switch

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<Field.Field orientation="horizontal" class="max-w-sm">
  <Field.Content>
    <Field.Label for="field-2fa">Two-step verification</Field.Label>
    <Field.Description id="field-2fa-description">
      Ask for a code when you sign in on a new device.
    </Field.Description>
  </Field.Content>
  <Switch id="field-2fa" aria-describedby="field-2fa-description" />
</Field.Field>
```

## Choice card

Wrap `Field.Field` in `Field.Label` to create selectable cards. This works with `RadioGroup.Item`, `Checkbox` and `Switch`. Set `role="presentation"` on the field, so that screen readers use its text as the name of the control.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<Field.Set class="w-full max-w-sm">
  <Field.Legend variant="label">Compute environment</Field.Legend>
  <RadioGroup.Root value="kubernetes" class="gap-2">
    <Field.Label for="kubernetes">
      <Field.Field role="presentation" orientation="horizontal">
        <Field.Content>
          <Field.Title>Kubernetes</Field.Title>
          <Field.Description>Run workloads on a cluster.</Field.Description>
        </Field.Content>
        <RadioGroup.Item value="kubernetes" id="kubernetes" />
      </Field.Field>
    </Field.Label>
    <Field.Label for="vm">
      <Field.Field role="presentation" orientation="horizontal">
        <Field.Content>
          <Field.Title>Virtual machine</Field.Title>
          <Field.Description>Run workloads on your own machine.</Field.Description>
        </Field.Content>
        <RadioGroup.Item value="vm" id="vm" />
      </Field.Field>
    </Field.Label>
  </RadioGroup.Root>
</Field.Set>
```

## Field group

Stack fields with `Field.Group`. Add `Field.Separator` to divide them.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
</script>

<Field.Group class="max-w-sm">
  <Field.Field orientation="horizontal">
    <Field.Label for="push">Push notifications</Field.Label>
    <Switch id="push" checked />
  </Field.Field>
  <Field.Separator>Or</Field.Separator>
  <Field.Field orientation="horizontal">
    <Field.Label for="mail">Email notifications</Field.Label>
    <Switch id="mail" />
  </Field.Field>
</Field.Group>
```

## Responsive layout

- **Vertical:** The default. Stacks the label, the control, and the supporting text.
- **Horizontal:** Set `orientation="horizontal"` to put the label and the control side by side.
- **Responsive:** Set `orientation="responsive"` to switch from vertical to horizontal when the `Field.Group` is wide enough.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Group class="max-w-lg">
  <Field.Field orientation="responsive">
    <Field.Content>
      <Field.Label for="responsive-name">Name</Field.Label>
      <Field.Description id="responsive-name-description">
        Your full name for identification.
      </Field.Description>
    </Field.Content>
    <Input
      id="responsive-name"
      placeholder="Ana Silva"
      aria-describedby="responsive-name-description"
    />
  </Field.Field>
</Field.Group>
```

## Validation and Errors

- Add `data-invalid` to `Field.Field` to show the field as invalid.
- Add `aria-invalid` to the control.
- Put `Field.Error` after the control or inside `Field.Content`. It also accepts an `errors` array.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
</script>

<Field.Field class="max-w-xs" data-invalid>
  <Input
    label="Email"
    type="email"
    value="ana@example"
    aria-invalid
    aria-describedby="email-error"
  />
  <Field.Error id="email-error">Enter a valid email address.</Field.Error>
</Field.Field>
```

## Accessibility

- `Field.Set` and `Field.Legend` keep related controls grouped for keyboard and assistive technology users.
- `Field.Field` has `role="group"`, so nested controls get their context from the label and the legend.
- Point `aria-describedby` at `Field.Description` or `Field.Error` so that screen readers announce them.
