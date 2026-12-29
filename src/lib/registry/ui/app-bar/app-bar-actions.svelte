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
  data-slot="app-bar-actions"
  class={cn(
    'sticky top-0 col-start-3 row-span-2 row-start-1 flex h-16 items-center gap-2 self-start justify-self-end px-2 text-on-surface-variant',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
