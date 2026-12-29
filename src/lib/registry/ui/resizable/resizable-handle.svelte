<script lang="ts">
  import * as ResizablePrimitive from 'paneforge';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    withHandle = false,
    ...restProps
  }: WithoutChildrenOrChild<ResizablePrimitive.PaneResizerProps> & {
    withHandle?: boolean;
  } = $props();
</script>

<!-- With a handle, the resizer is a gap between the panes. Without, it is a divider. -->
<ResizablePrimitive.PaneResizer
  bind:ref
  data-slot="resizable-handle"
  class={cn(
    'group/resizable-handle relative flex shrink-0 items-center justify-center outline-none',
    withHandle
      ? 'w-6 data-[direction=vertical]:h-6 data-[direction=vertical]:w-full'
      : 'w-px bg-outline-variant transition-[background-color,box-shadow] effects after:absolute after:-inset-x-1.5 after:inset-y-0 hover:bg-outline focus-visible:bg-secondary focus-visible:ring-1 focus-visible:ring-secondary data-[active=pointer]:bg-on-surface data-[direction=vertical]:h-px data-[direction=vertical]:w-full data-[direction=vertical]:after:inset-x-0 data-[direction=vertical]:after:-inset-y-1.5',
    className,
  )}
  {...restProps}
>
  {#if withHandle}
    <div
      class="h-12 w-1 rounded-[6px] bg-outline outline-offset-2 transition-[width,height,background-color] spring-fast group-focus-visible/resizable-handle:outline-3 group-focus-visible/resizable-handle:outline-secondary group-data-[active=pointer]/resizable-handle:h-13 group-data-[active=pointer]/resizable-handle:w-3 group-data-[active=pointer]/resizable-handle:bg-on-surface group-data-[direction=vertical]/resizable-handle:h-1 group-data-[direction=vertical]/resizable-handle:w-12 group-data-[direction=vertical]/resizable-handle:group-data-[active=pointer]/resizable-handle:h-3 group-data-[direction=vertical]/resizable-handle:group-data-[active=pointer]/resizable-handle:w-13"
    ></div>
  {/if}
</ResizablePrimitive.PaneResizer>
