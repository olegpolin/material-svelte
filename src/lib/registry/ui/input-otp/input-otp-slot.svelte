<script lang="ts">
  import { PinInput as InputOTPPrimitive } from 'bits-ui';
  import { textFieldVariants, type TextFieldVariant } from '#lib/components/ui/input/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    cell,
    variant = 'filled',
    class: className,
    ...restProps
  }: InputOTPPrimitive.CellProps & {
    variant?: TextFieldVariant;
  } = $props();
</script>

<InputOTPPrimitive.Cell
  {cell}
  bind:ref
  data-slot="input-otp-slot"
  class={cn(
    textFieldVariants({ variant }),
    'relative flex h-14 w-12 items-center justify-center rounded-xs outline-primary group-has-disabled/input-otp:border-on-surface/12 group-has-disabled/input-otp:text-on-surface/38 first:rounded-s-lg last:rounded-e-lg aria-invalid:outline-error data-[active=true]:outline-2 data-[active=true]:-outline-offset-2 data-[active=true]:outline-solid',
    variant === 'filled' && 'group-has-disabled/input-otp:bg-on-surface/10',
    className,
  )}
  {...restProps}
>
  {#snippet child({ props })}
    <div {...props} data-active={cell.isActive}>
      {cell.char}
      {#if cell.hasFakeCaret}
        <div class="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div class="h-6 w-0.5 animate-caret-blink bg-primary duration-1000"></div>
        </div>
      {/if}
    </div>
  {/snippet}
</InputOTPPrimitive.Cell>
