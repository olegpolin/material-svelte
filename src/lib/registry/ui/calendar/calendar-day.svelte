<script lang="ts">
  import { Calendar as CalendarPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CalendarPrimitive.DayProps = $props();
</script>

<CalendarPrimitive.Day
  bind:ref
  class={cn(
    'state-layer flex size-[calc(var(--cell-size)-8px)] cursor-pointer flex-col items-center justify-center rounded-full type-body-lg whitespace-nowrap text-on-surface focus-ring transition-colors effects outline-none select-none',
    'data-outside-month:text-on-surface-variant',
    'data-today:not-data-selected:text-primary data-today:not-data-selected:inset-ring data-today:not-data-selected:inset-ring-primary',
    'data-selected:bg-primary data-selected:text-on-primary',
    'data-unavailable:text-on-surface/38 data-unavailable:line-through data-disabled:pointer-events-none data-disabled:text-on-surface/38! data-disabled:inset-ring-on-surface/12! data-disabled:data-selected:bg-on-surface/10',
    '[&>span]:type-label-sm',
    className,
  )}
  {@attach ripple}
  {...restProps}
/>
