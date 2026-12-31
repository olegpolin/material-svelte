<script lang="ts">
  import type { HTMLTdAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLTdAttributes> = $props();
</script>

<td
  bind:this={ref}
  data-slot="table-cell"
  class={cn(
    'h-13 px-4 py-2 align-middle whitespace-nowrap has-[[role=checkbox]]:w-0 has-[[role=checkbox]]:pe-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</td>
