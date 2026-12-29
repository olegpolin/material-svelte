<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import { menuLabel } from '#lib/components/ui/dropdown-menu/menu.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    inset?: boolean;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="context-menu-label"
  data-inset={inset}
  class={cn(menuLabel, className)}
  {...restProps}
>
  {@render children?.()}
</div>
