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

<kbd
  bind:this={ref}
  data-slot="kbd"
  class={cn(
    "pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-xs bg-surface-container-highest px-1 font-sans type-label-md text-on-surface-variant select-none in-data-[slot=button]:bg-current/12 in-data-[slot=button]:text-inherit in-data-[slot=tooltip-content]:bg-current/12 in-data-[slot=tooltip-content]:text-inherit [&_svg:not([class*='size-'])]:size-3.5",
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</kbd>
