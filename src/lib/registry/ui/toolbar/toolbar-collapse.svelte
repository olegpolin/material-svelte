<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    open = $bindable(true),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    open?: boolean;
  } = $props();
</script>

<!-- The negative margin removes the gap beside the closed content. -->
<div
  bind:this={ref}
  data-slot="toolbar-collapse"
  data-open={open}
  inert={!open}
  class={cn(
    'grid opacity-0 transition-[grid-template-columns,grid-template-rows,margin,opacity] spring-fast group-data-horizontal/toolbar:-me-3 group-data-horizontal/toolbar:grid-cols-[0fr] group-data-vertical/toolbar:-mb-3 group-data-vertical/toolbar:grid-rows-[0fr] data-open:me-0! data-open:mb-0! data-open:opacity-100 group-data-horizontal/toolbar:data-open:grid-cols-[1fr] group-data-vertical/toolbar:data-open:grid-rows-[1fr]',
    className,
  )}
  {...restProps}
>
  <div
    class="flex min-h-0 min-w-0 items-center gap-3 overflow-clip [overflow-clip-margin:6px] group-data-vertical/toolbar:flex-col"
  >
    {@render children?.()}
  </div>
</div>
