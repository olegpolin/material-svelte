---
title: Radio Group
description: A set of checkable buttons—known as radio buttons—where no more than one of the buttons can be checked at a time.
doc: https://bits-ui.com/docs/components/radio-group
api: https://bits-ui.com/docs/components/radio-group#api-reference
material: https://m3.material.io/components/radio-button/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<RadioGroup.Root value="vibrate" class="w-fit">
  <div class="flex items-center gap-4">
    <RadioGroup.Item value="sound" id="sound" />
    <Label for="sound">Sound</Label>
  </div>
  <div class="flex items-center gap-4">
    <RadioGroup.Item value="vibrate" id="vibrate" />
    <Label for="vibrate">Vibrate</Label>
  </div>
  <div class="flex items-center gap-4">
    <RadioGroup.Item value="silent" id="silent" />
    <Label for="silent">Silent</Label>
  </div>
</RadioGroup.Root>
```

## Installation

<InstallCommand name="radio-group" />

## Usage

```svelte
<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<RadioGroup.Root value="one">
  <div class="flex items-center gap-4">
    <RadioGroup.Item value="one" id="one" />
    <Label for="one">Option one</Label>
  </div>
  <div class="flex items-center gap-4">
    <RadioGroup.Item value="two" id="two" />
    <Label for="two">Option two</Label>
  </div>
</RadioGroup.Root>
```

## Description

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';

  const options = [
    { value: 'default', title: 'Default', description: 'Standard spacing for most use cases.' },
    { value: 'comfortable', title: 'Comfortable', description: 'More space between elements.' },
    { value: 'compact', title: 'Compact', description: 'Minimal spacing for dense layouts.' },
  ];
</script>

<RadioGroup.Root value="comfortable" class="w-fit">
  {#each options as option (option.value)}
    <Field.Field orientation="horizontal">
      <RadioGroup.Item value={option.value} id="density-{option.value}" />
      <Field.Content>
        <Field.Label for="density-{option.value}">{option.title}</Field.Label>
        <Field.Description>{option.description}</Field.Description>
      </Field.Content>
    </Field.Field>
  {/each}
</RadioGroup.Root>
```

## Choice card

Wrap `Field.Field` in `Field.Label` to make the whole card selectable.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';

  const plans = [
    { value: 'plus', title: 'Plus', description: 'For individuals and small teams.' },
    { value: 'pro', title: 'Pro', description: 'For growing businesses.' },
    { value: 'enterprise', title: 'Enterprise', description: 'For large teams and enterprises.' },
  ];
</script>

<RadioGroup.Root value="plus" class="max-w-sm gap-2">
  {#each plans as plan (plan.value)}
    <Field.Label for="plan-{plan.value}">
      <Field.Field role="presentation" orientation="horizontal">
        <Field.Content>
          <Field.Title>{plan.title}</Field.Title>
          <Field.Description>{plan.description}</Field.Description>
        </Field.Content>
        <RadioGroup.Item value={plan.value} id="plan-{plan.value}" />
      </Field.Field>
    </Field.Label>
  {/each}
</RadioGroup.Root>
```

## Fieldset

Use `Field.Set` and `Field.Legend` to name the group.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<Field.Set class="w-full max-w-xs">
  <Field.Legend>Subscription</Field.Legend>
  <Field.Description>Yearly plans offer the best value.</Field.Description>
  <RadioGroup.Root value="monthly">
    <Field.Field orientation="horizontal">
      <RadioGroup.Item value="monthly" id="monthly" />
      <Field.Label for="monthly">Monthly ($9.99 per month)</Field.Label>
    </Field.Field>
    <Field.Field orientation="horizontal">
      <RadioGroup.Item value="yearly" id="yearly" />
      <Field.Label for="yearly">Yearly ($99.99 per year)</Field.Label>
    </Field.Field>
  </RadioGroup.Root>
</Field.Set>
```

## Disabled

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<RadioGroup.Root value="fast" class="w-fit" disabled>
  <Field.Field orientation="horizontal" data-disabled="true">
    <RadioGroup.Item value="fast" id="fast" />
    <Field.Label for="fast">Fast charging</Field.Label>
  </Field.Field>
  <Field.Field orientation="horizontal" data-disabled="true">
    <RadioGroup.Item value="slow" id="slow" />
    <Field.Label for="slow">Adaptive charging</Field.Label>
  </Field.Field>
</RadioGroup.Root>
```

## Invalid

Set `aria-invalid` on the items and `data-invalid` on the fields.

```svelte run
<script lang="ts">
  import * as Field from '#lib/components/ui/field/index.js';
  import * as RadioGroup from '#lib/components/ui/radio-group/index.js';
</script>

<RadioGroup.Root value="email" class="w-fit">
  <Field.Field orientation="horizontal" data-invalid>
    <RadioGroup.Item value="email" id="notify-email" aria-invalid />
    <Field.Label for="notify-email">Email only</Field.Label>
  </Field.Field>
  <Field.Field orientation="horizontal" data-invalid>
    <RadioGroup.Item value="sms" id="notify-sms" aria-invalid />
    <Field.Label for="notify-sms">SMS only</Field.Label>
  </Field.Field>
</RadioGroup.Root>
```
