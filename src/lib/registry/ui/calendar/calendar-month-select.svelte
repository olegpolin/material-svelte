<script lang="ts">
  import arrowDropDownIcon from '@material-symbols/svg-600/rounded/arrow_drop_down.svg?raw';
  import { Calendar as CalendarPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import { select, selectButton, selectOption } from './select.js';

  let {
    ref = $bindable(null),
    class: className,
    value,
    onchange,
    ...restProps
  }: WithoutChildrenOrChild<CalendarPrimitive.MonthSelectProps> = $props();
</script>

<span class={cn(selectButton, className)}>
  <CalendarPrimitive.MonthSelect
    bind:ref
    class={[select, '[&::picker(select)]:min-w-28 [&:open::picker(select)]:grid']}
    {...restProps}
  >
    {#snippet child({ props, monthItems, selectedMonthItem })}
      <select {...props} {value} {onchange}>
        {#each monthItems as monthItem (monthItem.value)}
          <option
            value={monthItem.value}
            selected={
              value !== undefined
                ? monthItem.value === value
                : monthItem.value === selectedMonthItem?.value
            }
            class={[
              selectOption,
              'min-h-11 gap-2 rounded-xs px-3 type-label-lg first:rounded-t-md last:rounded-b-md checked:rounded-md checked:bg-tertiary-container checked:text-on-tertiary-container [&:not(:checked)::checkmark]:hidden',
            ]}
          >
            {monthItem.label}
          </option>
        {/each}
      </select>
      <span aria-hidden="true">
        {monthItems.find((item) => item.value === value)?.label || selectedMonthItem?.label}
      </span>
      <Icon icon={arrowDropDownIcon} class="size-4.5" />
    {/snippet}
  </CalendarPrimitive.MonthSelect>
</span>
