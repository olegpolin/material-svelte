<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import removeIcon from '@material-symbols/svg-600/rounded/remove.svg?raw';
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import { menuItem, menuItemIndicator } from './menu.js';
  import type { Snippet } from 'svelte';

  let {
    ref = $bindable(null),
    checked = $bindable(false),
    indeterminate = $bindable(false),
    class: className,
    children: childrenProp,
    closeOnSelect = false,
    ...restProps
  }: WithoutChildrenOrChild<DropdownMenuPrimitive.CheckboxItemProps> & {
    children?: Snippet;
  } = $props();
</script>

<DropdownMenuPrimitive.CheckboxItem
  bind:ref
  {closeOnSelect}
  bind:checked
  bind:indeterminate
  data-slot="dropdown-menu-checkbox-item"
  class={cn(menuItem, className)}
  {@attach ripple}
  {...restProps}
>
  {#snippet children({ indeterminate })}
    <span data-slot="dropdown-menu-checkbox-item-indicator" class={menuItemIndicator}>
      <Icon icon={indeterminate ? removeIcon : checkIcon} />
    </span>
    {@render childrenProp?.()}
  {/snippet}
</DropdownMenuPrimitive.CheckboxItem>
