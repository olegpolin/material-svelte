<script lang="ts">
  import { RadioGroup as RadioGroupPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<RadioGroupPrimitive.ItemProps> = $props();
</script>

<RadioGroupPrimitive.Item
  bind:ref
  data-slot="radio-group-item"
  class={cn(
    'peer group/radio-group-item state-layer touch-target block size-5 shrink-0 cursor-pointer rounded-full border-2 border-on-surface-variant text-on-surface transition-colors effects outline-none before:-inset-3 before:outline-secondary before:[--ripple-x:50%] before:[--ripple-y:50%] hover:border-on-surface focus-visible:border-on-surface focus-visible:before:outline-3 active:text-primary disabled:cursor-default disabled:border-on-surface/38 aria-invalid:border-error aria-invalid:text-error data-checked:border-primary data-checked:text-primary data-checked:active:text-on-surface data-checked:disabled:border-on-surface/38 data-checked:aria-invalid:border-error data-checked:aria-invalid:text-error',
    className,
  )}
  {@attach ripple}
  {...restProps}
>
  {#snippet children({ checked })}
    <span
      data-slot="radio-group-indicator"
      class={cn(
        'absolute inset-0.75 rounded-full bg-primary transition-[scale] spring-fast group-disabled/radio-group-item:bg-on-surface/38 group-aria-invalid/radio-group-item:bg-error',
        !checked && 'scale-0',
      )}
    ></span>
  {/snippet}
</RadioGroupPrimitive.Item>
