<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChild } from '#lib/utils.js';
  import { menuItem, menuItemIndicator } from '#lib/components/ui/dropdown-menu/menu.js';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    children: childrenProp,
    closeOnSelect = false,
    ...restProps
  }: WithoutChild<ContextMenuPrimitive.RadioItemProps> & {
    inset?: boolean;
  } = $props();
</script>

<ContextMenuPrimitive.RadioItem
  bind:ref
  {closeOnSelect}
  data-slot="context-menu-radio-item"
  data-inset={inset}
  class={cn(menuItem, className)}
  {@attach ripple}
  {...restProps}
>
  {#snippet children({ checked })}
    <span data-slot="context-menu-radio-item-indicator" class={menuItemIndicator}>
      <Icon icon={checkIcon} />
    </span>
    {@render childrenProp?.({ checked })}
  {/snippet}
</ContextMenuPrimitive.RadioItem>
