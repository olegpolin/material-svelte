<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="item-actions"
  class={cn(
    "flex shrink-0 items-center gap-2 type-label-sm text-on-surface-variant group-data-selected/item:text-inherit group-data-disabled/item:text-inherit [&_svg:not([class*='size-'])]:size-5",
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
