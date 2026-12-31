<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import removeIcon from '@material-symbols/svg-600/rounded/remove.svg?raw';
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import { menuItem, menuItemIndicator } from '#lib/components/ui/dropdown-menu/menu.js';
  import type { Snippet } from 'svelte';

  let {
    ref = $bindable(null),
    checked = $bindable(false),
    indeterminate = $bindable(false),
    class: className,
    inset,
    children: childrenProp,
    closeOnSelect = false,
    ...restProps
  }: WithoutChildrenOrChild<ContextMenuPrimitive.CheckboxItemProps> & {
    inset?: boolean;
    children?: Snippet;
  } = $props();
</script>

<ContextMenuPrimitive.CheckboxItem
  bind:ref
  {closeOnSelect}
  bind:checked
  bind:indeterminate
  data-slot="context-menu-checkbox-item"
  data-inset={inset}
  class={cn(menuItem, className)}
  {@attach ripple}
  {...restProps}
>
  {#snippet children({ indeterminate })}
    <span data-slot="context-menu-checkbox-item-indicator" class={menuItemIndicator}>
      <Icon icon={indeterminate ? removeIcon : checkIcon} />
    </span>
    {@render childrenProp?.()}
  {/snippet}
</ContextMenuPrimitive.CheckboxItem>
