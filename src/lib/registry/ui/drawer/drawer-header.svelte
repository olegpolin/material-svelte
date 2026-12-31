<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="drawer-header"
  class={cn(
    'flex flex-col gap-1 px-6 pt-6 pb-4 group-has-data-[slot=drawer-handle]/drawer-content:group-data-[vaul-drawer-direction=bottom]/drawer-content:pt-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
