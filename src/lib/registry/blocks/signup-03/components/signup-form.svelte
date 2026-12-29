<script lang="ts">
  import type { HTMLFormAttributes } from 'svelte/elements';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import { sunny } from '#lib/registry/lib/shapes.js';
  import { cn } from '#lib/utils.js';

  let { class: className, ...restProps }: HTMLFormAttributes = $props();
</script>

<form
  class={cn('flex w-full max-w-4xl flex-col gap-8 rounded-3xl bg-surface p-6 sm:p-10', className)}
  {...restProps}
>
  <div class="size-12 bg-primary" style:clip-path={sunny}></div>
  <div class="grid gap-x-12 gap-y-8 md:grid-cols-2">
    <header class="flex flex-col gap-2">
      <h1 class="type-display-sm type-emphasized">Create an account</h1>
      <p class="type-body-lg text-on-surface-variant">One account for everything at Acme</p>
    </header>
    <Field.Group>
      <Input label="Name" autocomplete="name" required />
      <Input label="Email" type="email" autocomplete="email" required />
      <Field.Field>
        <Input
          label="Password"
          type="password"
          autocomplete="new-password"
          minlength={8}
          required
        />
        <Field.Description>At least 8 characters.</Field.Description>
      </Field.Field>
      <Input label="Confirm password" type="password" autocomplete="new-password" required />
    </Field.Group>
  </div>
  <div class="flex flex-wrap items-center justify-end gap-2">
    <Button variant="text" size="md" href="##">Sign in instead</Button>
    <Button type="submit" size="md">Next</Button>
  </div>
</form>
