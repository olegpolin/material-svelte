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
  data-slot="trace-description"
  class={cn('shrink-0 type-body-md text-on-surface-variant tabular-nums', className)}
  {...restProps}
>
  {@render children?.()}
</span>
