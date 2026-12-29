<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: RangeCalendarPrimitive.CellProps = $props();
</script>

<RangeCalendarPrimitive.Cell
  bind:ref
  class={cn(
    'relative flex h-(--cell-size) w-(--cell-size) min-w-10 items-center justify-center p-0 focus-within:z-1',
    // The band behind the range. It is as high as the days and rounded where it wraps.
    'before:absolute before:-inset-x-px before:inset-y-1 first:before:start-1 first:before:rounded-s-full last:before:end-1 last:before:rounded-e-full data-range-end:before:end-1/2 data-range-middle:before:bg-secondary-container data-range-start:before:start-1/2',
    // Without this, a start date that has no end date yet would have half a band.
    'data-range-end:before:bg-secondary-container group-has-[[data-range-end],[data-range-middle]]/calendar:data-range-start:before:bg-secondary-container',
    className,
  )}
  {...restProps}
/>
