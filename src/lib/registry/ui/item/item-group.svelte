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
  data-slot="item-group"
  class={cn(
    'group/item-group flex w-full flex-col has-data-[variant=segmented]:gap-0.5',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
