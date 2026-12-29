---
title: Input OTP
description: Accessible one-time password component with copy-paste functionality.
doc: https://bits-ui.com/docs/components/pin-input
api: https://bits-ui.com/docs/components/pin-input#api-reference
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root maxlength={6} value="123" aria-label="Verification code">
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Installation

<InstallCommand name="input-otp" />

## Usage

```svelte
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root maxlength={6} aria-label="Verification code">
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Variant

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root maxlength={6} aria-label="Verification code">
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells as cell (cell)}
        <InputOTP.Slot {cell} variant="outlined" />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Pattern

Use the `pattern` prop to limit what can be entered.

```svelte run
<script lang="ts">
  import { REGEXP_ONLY_DIGITS } from 'bits-ui';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root maxlength={6} pattern={REGEXP_ONLY_DIGITS} aria-label="Verification code">
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Separator

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root maxlength={6} aria-label="Verification code">
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells.slice(0, 3) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(3, 6) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Disabled

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root maxlength={6} value="123456" disabled aria-label="Verification code">
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Controlled

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';

  let value = $state('');
</script>

<div class="flex flex-col items-center gap-4">
  <InputOTP.Root maxlength={6} bind:value aria-label="Verification code">
    {#snippet children({ cells })}
      <InputOTP.Group>
        {#each cells as cell (cell)}
          <InputOTP.Slot {cell} />
        {/each}
      </InputOTP.Group>
    {/snippet}
  </InputOTP.Root>
  <p class="type-body-md text-on-surface-variant">
    {value ? `You entered ${value}` : 'Enter the code'}
  </p>
</div>
```

## Invalid

Set `aria-invalid` on the root for screen readers, and on the slots for the color.

```svelte run
<script lang="ts">
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root maxlength={6} value="000000" aria-label="Verification code" aria-invalid>
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells as cell (cell)}
        <InputOTP.Slot {cell} aria-invalid />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Four Digits

```svelte run
<script lang="ts">
  import { REGEXP_ONLY_DIGITS } from 'bits-ui';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root maxlength={4} pattern={REGEXP_ONLY_DIGITS} aria-label="PIN">
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Alphanumeric

```svelte run
<script lang="ts">
  import { REGEXP_ONLY_DIGITS_AND_CHARS } from 'bits-ui';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<InputOTP.Root maxlength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS} aria-label="Code">
  {#snippet children({ cells })}
    <InputOTP.Group>
      {#each cells.slice(0, 3) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
    <InputOTP.Separator />
    <InputOTP.Group>
      {#each cells.slice(3, 6) as cell (cell)}
        <InputOTP.Slot {cell} />
      {/each}
    </InputOTP.Group>
  {/snippet}
</InputOTP.Root>
```

## Form

```svelte run
<script lang="ts">
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
</script>

<form class="flex w-full max-w-sm flex-col gap-5">
  <div class="flex flex-col gap-1">
    <h3 class="type-title-lg">Verify your login</h3>
    <p class="type-body-md text-on-surface-variant">Enter the code we sent to ana@example.com.</p>
  </div>
  <Field.Field>
    <Field.Label for="otp-form">Verification code</Field.Label>
    <InputOTP.Root maxlength={6} inputId="otp-form" required>
      {#snippet children({ cells })}
        <InputOTP.Group>
          {#each cells as cell (cell)}
            <InputOTP.Slot {cell} />
          {/each}
        </InputOTP.Group>
      {/snippet}
    </InputOTP.Root>
  </Field.Field>
  <div class="flex justify-end gap-2">
    <Button type="button" variant="text">Resend code</Button>
    <Button type="submit">Verify</Button>
  </div>
</form>
```
