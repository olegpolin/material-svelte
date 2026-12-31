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
  data-slot="navigation-rail-content"
  class={cn(
    'no-scrollbar flex min-h-0 flex-1 flex-col gap-1 overflow-x-hidden overflow-y-auto pb-5 transition-[gap] spring not-first:pt-10 group-data-[expanded=true]/navigation-rail:gap-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
