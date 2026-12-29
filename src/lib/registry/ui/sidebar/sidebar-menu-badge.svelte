<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="sidebar-menu-badge"
  data-sidebar="menu-badge"
  class={cn(
    'pointer-events-none absolute end-6 top-0 flex h-14 items-center type-label-lg text-on-surface-variant tabular-nums select-none group-data-[collapsible=icon]:hidden peer-data-[size=lg]/menu-button:h-16 peer-data-[size=sm]/menu-button:h-10 peer-data-active/menu-button:text-on-secondary-container',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
