<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import { Select as SelectPrimitive } from 'bits-ui';
  import { menuItem } from '#lib/components/ui/dropdown-menu/menu.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    value,
    label,
    children: childrenProp,
    ...restProps
  }: WithoutChild<SelectPrimitive.ItemProps> = $props();
</script>

<SelectPrimitive.Item
  bind:ref
  {value}
  {label}
  data-slot="select-item"
  class={cn(
    menuItem,
    'data-highlighted:[--state-opacity:10%] data-selected:rounded-md data-selected:bg-(--menu-selected) data-selected:text-(--on-menu-selected) data-selected:[--on-menu-variant:var(--on-menu-selected)]',
    className,
  )}
  {@attach ripple}
  {...restProps}
>
  {#snippet children({ selected, highlighted })}
    <span
      class={cn(
        'flex w-5 shrink-0 overflow-hidden transition-[width,margin,opacity] spring-fast',
        !selected && '-me-2 w-0 opacity-0',
      )}
    >
      <Icon icon={checkIcon} />
    </span>
    {#if childrenProp}
      {@render childrenProp({ selected, highlighted })}
    {:else}
      {label || value}
    {/if}
  {/snippet}
</SelectPrimitive.Item>
