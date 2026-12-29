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
  data-slot="app-bar-leading"
  class={cn(
    'sticky top-0 col-start-1 row-span-2 row-start-1 flex h-16 items-center self-start px-2 *:data-[slot=button]:text-on-surface',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
