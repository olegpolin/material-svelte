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
  data-slot="item-overline"
  class={cn(
    'type-label-sm text-on-surface-variant group-data-selected/item:text-inherit group-data-disabled/item:text-inherit',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
