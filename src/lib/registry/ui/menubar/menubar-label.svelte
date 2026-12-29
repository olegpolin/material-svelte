<script lang="ts">
  import { type WithElementRef } from 'bits-ui';
  import { cn } from '#lib/utils.js';
  import { menuLabel } from '#lib/components/ui/dropdown-menu/menu.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    inset,
    children,
    class: className,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> & {
    inset?: boolean;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="menubar-label"
  data-inset={inset}
  class={cn(menuLabel, className)}
  {...restProps}
>
  {@render children?.()}
</div>
