<script lang="ts">
  import type { HTMLTableAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLTableAttributes> = $props();
</script>

<div
  data-slot="table-container"
  class="relative w-full overflow-x-auto rounded-md border border-outline-variant bg-surface"
>
  <table
    bind:this={ref}
    data-slot="table"
    class={cn('w-full caption-bottom type-body-md', className)}
    {...restProps}
  >
    {@render children?.()}
  </table>
</div>
