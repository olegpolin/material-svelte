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
  data-slot="code-block-title"
  class={cn(
    "min-w-0 truncate type-title-sm text-on-surface group-data-[size=sm]/code-block:type-label-md group-data-[variant=error]/code-block:text-inherit [&_svg]:pointer-events-none [&_svg]:inline-block [&_svg]:align-[-0.25em] [&_svg:not([class*='size-'])]:size-5 *:[svg]:me-2",
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
