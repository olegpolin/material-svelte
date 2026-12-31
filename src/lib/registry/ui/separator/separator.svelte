<script lang="ts">
  import { Separator as SeparatorPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    'data-slot': dataSlot = 'separator',
    ...restProps
  }: SeparatorPrimitive.RootProps & {
    /** Leaves a space of 16 pixels at the start or on both sides. */
    inset?: 'start' | 'middle';
  } = $props();
</script>

<SeparatorPrimitive.Root
  bind:ref
  data-slot={dataSlot}
  class={cn(
    'shrink-0 bg-outline-variant data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch',
    inset && 'data-horizontal:ms-4 data-horizontal:w-auto data-vertical:mt-4',
    inset === 'middle' && 'data-horizontal:me-4 data-vertical:mb-4',
    className,
  )}
  {...restProps}
/>
