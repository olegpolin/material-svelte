<script lang="ts">
  import { Calendar as CalendarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CalendarPrimitive.HeadCellProps = $props();
</script>

<CalendarPrimitive.HeadCell
  bind:ref
  class={cn(
    'flex h-12 w-(--cell-size) min-w-10 items-center justify-center p-0 type-body-lg text-on-surface',
    className,
  )}
  {...restProps}
/>
