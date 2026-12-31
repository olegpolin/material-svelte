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
    ...restProps
  }: WithoutChildrenOrChild<CalendarPrimitive.YearSelectProps> = $props();

  const currentYear = new Date().getFullYear();
</script>

<span class={cn(selectButton, className)}>
  <CalendarPrimitive.YearSelect
    bind:ref
    class={[
      select,
      '[&::picker(select)]:gap-y-4 [&::picker(select)]:p-3 [&:open::picker(select)]:grid [&:open::picker(select)]:grid-cols-3',
    ]}
    {...restProps}
  >
    {#snippet child({ props, yearItems, selectedYearItem })}
      <select {...props} {value}>
        {#each yearItems as yearItem (yearItem.value)}
          <option
            value={yearItem.value}
            selected={
              value !== undefined
                ? yearItem.value === value
                : yearItem.value === selectedYearItem?.value
            }
            class={[
              selectOption,
              'h-9 w-18 justify-center rounded-full type-body-lg checked:bg-primary checked:text-on-primary [&::checkmark]:hidden',
              yearItem.value === currentYear && 'not-checked:text-primary not-checked:inset-ring',
            ]}
          >
            {yearItem.label}
          </option>
        {/each}
      </select>
      <span aria-hidden="true">
        {yearItems.find((item) => item.value === value)?.label || selectedYearItem?.label || value}
      </span>
      <Icon icon={arrowDropDownIcon} class="size-4.5" />
    {/snippet}
  </CalendarPrimitive.YearSelect>
</span>
