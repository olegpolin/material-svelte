<script lang="ts">
  import { Checkbox as CheckboxPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    checked = $bindable(false),
    indeterminate = $bindable(false),
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<CheckboxPrimitive.RootProps> = $props();

  const selected = $derived(checked || indeterminate);
</script>

<CheckboxPrimitive.Root
  bind:ref
  bind:checked
  bind:indeterminate
  data-slot="checkbox"
  class={cn(
    'peer group/checkbox state-layer touch-target block size-4.5 shrink-0 cursor-pointer rounded-[2px] border-2 transition-colors effects outline-none before:-inset-3.25 before:rounded-full before:outline-secondary before:[--ripple-x:50%] before:[--ripple-y:50%] focus-visible:before:outline-3 disabled:cursor-default aria-invalid:text-error',
    selected
      ? 'border-transparent bg-primary text-primary active:text-on-surface disabled:bg-on-surface/38 aria-invalid:bg-error'
      : 'border-on-surface-variant text-on-surface hover:border-on-surface focus-visible:border-on-surface active:text-primary disabled:border-on-surface/38 aria-invalid:border-error',
    className,
  )}
  {@attach ripple}
  {...restProps}
>
  {#snippet children({ checked, indeterminate })}
    <svg
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      data-slot="checkbox-indicator"
      class="absolute -inset-0.5 stroke-on-primary stroke-2 group-disabled/checkbox:stroke-surface group-aria-invalid/checkbox:stroke-on-error"
    >
      <path
        d={indeterminate ? 'M4.5 9L7.2 9L13.5 9' : 'M4.5 9L7.2 11.7L13.5 5.4'}
        pathLength="1"
        stroke-linecap="square"
        stroke-dasharray="1 2"
        class={cn(
          'transition-[d,stroke-dashoffset] spring',
          !checked && !indeterminate && 'invisible delay-100 duration-0 [stroke-dashoffset:1.2]',
        )}
      />
    </svg>
  {/snippet}
</CheckboxPrimitive.Root>
