<script lang="ts">
  import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
  import { cn } from '#lib/utils.js';
  import { getSplitButtonCtx } from './split-button.svelte';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: Omit<ButtonProps, 'variant' | 'size' | 'shape' | 'width'> = $props();

  const ctx = $derived(getSplitButtonCtx()());
</script>

<Button
  bind:ref
  data-slot="split-button-leading"
  variant={ctx.variant}
  size={ctx.size}
  class={cn(
    'min-w-12 rounded-e-(--inner) [--corner-pressed:var(--corner-rest)] not-disabled:hover:rounded-e-(--inner-active) focus-visible:z-10 focus-visible:rounded-e-(--inner-active) not-disabled:active:rounded-e-(--inner-active) data-[size=sm]:pe-3 data-[size=xs]:pe-2.5',
    className,
  )}
  {...restProps}
/>
