<script lang="ts">
  import type { HTMLFormAttributes } from 'svelte/elements';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
  import { cn } from '#lib/utils.js';

  let { class: className, ...restProps }: HTMLFormAttributes = $props();
</script>

<form
  class={cn('flex w-full max-w-md flex-col gap-8 rounded-3xl bg-surface p-6 sm:p-10', className)}
  {...restProps}
>
  <header class="flex flex-col gap-2">
    <h1 class="type-headline-md type-emphasized">Enter the code</h1>
    <p class="type-body-lg text-on-surface-variant">We sent 6 digits to ana@example.com</p>
  </header>
  <InputOTP.Root maxlength={6} required aria-label="Verification code">
    {#snippet children({ cells })}
      <InputOTP.Group>
        {#each cells as cell (cell)}
          <InputOTP.Slot {cell} />
        {/each}
      </InputOTP.Group>
    {/snippet}
  </InputOTP.Root>
  <div class="flex flex-col gap-2">
    <Button type="submit" size="md">Verify</Button>
    <Button variant="text" size="md">Send a new code</Button>
  </div>
</form>
