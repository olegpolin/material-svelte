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

<!-- Only visible while the rail is expanded. -->
<div
  bind:this={ref}
  data-slot="navigation-rail-label"
  class={cn(
    'flex h-0 shrink-0 items-center overflow-hidden ps-9 pe-5 type-title-sm whitespace-nowrap text-on-surface-variant opacity-0 transition-[height,opacity] spring group-data-[expanded=true]/navigation-rail:h-14 group-data-[expanded=true]/navigation-rail:opacity-100',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
