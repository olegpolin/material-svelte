<script lang="ts">
  import { RangeCalendar as RangeCalendarPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: RangeCalendarPrimitive.DayProps = $props();
</script>

<RangeCalendarPrimitive.Day
  bind:ref
  class={cn(
    'state-layer flex size-[calc(var(--cell-size)-8px)] cursor-pointer flex-col items-center justify-center rounded-full type-body-lg whitespace-nowrap text-on-surface focus-ring transition-colors effects outline-none select-none data-highlighted:not-hover:not-focus-visible:[--state-opacity:0%]',
    'data-outside-month:text-on-surface-variant',
    'data-today:inset-ring data-today:inset-ring-primary data-today:not-data-selected:text-primary',
    'data-range-middle:text-on-secondary-container',
    'data-range-end:bg-primary data-range-end:text-on-primary data-range-start:bg-primary data-range-start:text-on-primary',
    'data-unavailable:text-on-surface/38 data-unavailable:line-through data-disabled:pointer-events-none data-disabled:text-on-surface/38! data-disabled:inset-ring-on-surface/12! data-disabled:data-range-end:bg-on-surface/10 data-disabled:data-range-start:bg-on-surface/10',
    '[&>span]:type-label-sm',
    className,
  )}
  {@attach ripple}
  {...restProps}
/>
