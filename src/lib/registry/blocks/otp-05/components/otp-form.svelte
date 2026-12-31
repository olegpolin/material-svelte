<script lang="ts">
  import smsIcon from '@material-symbols/svg-600/rounded/sms-fill.svg?raw';
  import type { HTMLFormAttributes } from 'svelte/elements';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputOTP from '#lib/components/ui/input-otp/index.js';
  import { puffyDiamond } from '#lib/registry/lib/shapes.js';
  import { cn } from '#lib/utils.js';

  let { class: className, ...restProps }: HTMLFormAttributes = $props();
</script>

<form class={cn('flex w-full max-w-sm flex-col gap-8', className)} {...restProps}>
  <header class="flex flex-col items-center gap-2 text-center">
    <div
      class="mb-4 grid size-24 place-items-center bg-primary-container text-on-primary-container"
      style:clip-path={puffyDiamond}
    >
      <Icon icon={smsIcon} class="size-10" />
    </div>
    <h1 class="type-headline-md type-emphasized">Enter the code</h1>
    <p class="type-body-lg text-on-surface-variant">We sent 6 digits to ana@example.com</p>
  </header>
  <InputOTP.Root class="justify-center" maxlength={6} required aria-label="Verification code">
    {#snippet children({ cells })}
      <InputOTP.Group>
        {#each cells as cell (cell)}
          <InputOTP.Slot {cell} />
        {/each}
      </InputOTP.Group>
    {/snippet}
  </InputOTP.Root>
  <div class="flex justify-center gap-2">
    <Button variant="text" size="md">Send a new code</Button>
    <Button type="submit" size="md">Verify</Button>
  </div>
</form>
