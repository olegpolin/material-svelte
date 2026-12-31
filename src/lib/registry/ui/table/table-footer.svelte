<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLTableSectionElement>> = $props();
</script>

<tfoot
  bind:this={ref}
  data-slot="table-footer"
  class={cn(
    'border-t border-outline-variant type-title-sm [&_tr]:border-0 [&_tr]:hover:bg-transparent',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</tfoot>
