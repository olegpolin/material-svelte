<script lang="ts">
  import { Calendar as CalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CalendarPrimitive.CellProps = $props();
</script>

<CalendarPrimitive.Cell
  bind:ref
  class={cn(
    'relative flex h-(--cell-size) w-(--cell-size) min-w-10 items-center justify-center p-0 focus-within:z-1',
    className,
  )}
  {...restProps}
/>
