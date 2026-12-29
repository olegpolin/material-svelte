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
  data-slot="alert-action"
  class={cn(
    'flex items-center gap-2 max-sm:col-span-full max-sm:mt-3 max-sm:justify-end sm:-col-end-1 sm:row-span-2 sm:row-start-1',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
