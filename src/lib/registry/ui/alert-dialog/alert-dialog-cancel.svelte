<script lang="ts">
  import { AlertDialog as AlertDialogPrimitive } from 'bits-ui';
  import {
    buttonVariants,
    type ButtonVariant,
    type ButtonSize,
  } from '#lib/components/ui/button/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'text',
    size = 'sm',
    ...restProps
  }: AlertDialogPrimitive.CancelProps & {
    variant?: ButtonVariant;
    size?: ButtonSize;
  } = $props();
</script>

<AlertDialogPrimitive.Cancel
  bind:ref
  data-slot="alert-dialog-cancel"
  class={cn(buttonVariants({ variant, size }), className)}
  {@attach ripple}
  {...restProps}
/>
