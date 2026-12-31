<script lang="ts">
  import type { HTMLFormAttributes } from 'svelte/elements';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { cn } from '#lib/utils.js';

  let { class: className, ...restProps }: HTMLFormAttributes = $props();
</script>

<form
  class={cn('flex w-full max-w-md flex-col gap-8 rounded-3xl bg-surface p-6 sm:p-10', className)}
  {...restProps}
>
  <header class="flex flex-col gap-2">
    <h1 class="type-headline-md type-emphasized">Create an account</h1>
    <p class="type-body-lg text-on-surface-variant">One account for everything at Acme</p>
  </header>
  <Field.Group>
    <Input label="Name" autocomplete="name" required />
    <Input label="Email" type="email" autocomplete="email" required />
    <Field.Field>
      <Input label="Password" type="password" autocomplete="new-password" minlength={8} required />
      <Field.Description>At least 8 characters.</Field.Description>
    </Field.Field>
    <Input label="Confirm password" type="password" autocomplete="new-password" required />
  </Field.Group>
  <div class="flex flex-col gap-2">
    <Button type="submit" size="md">Create account</Button>
    <Button variant="text" size="md" href="##">Sign in instead</Button>
  </div>
</form>
