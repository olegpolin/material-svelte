<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> = $props();
</script>

<span
  bind:this={ref}
  data-slot="trace-icon"
  aria-hidden="true"
  class={cn(
    "flex size-5 shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-5 [[data-slot=trace-title]~&]:-ms-1",
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>
