<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import removeIcon from '@material-symbols/svg-600/rounded/remove.svg?raw';
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import { menuItem, menuItemIndicator } from '#lib/components/ui/dropdown-menu/menu.js';
  import type { Snippet } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    checked = $bindable(false),
    indeterminate = $bindable(false),
    inset,
    children: childrenProp,
    closeOnSelect = false,
    ...restProps
  }: WithoutChildrenOrChild<MenubarPrimitive.CheckboxItemProps> & {
    inset?: boolean;
    children?: Snippet;
  } = $props();
</script>

<MenubarPrimitive.CheckboxItem
  bind:ref
  {closeOnSelect}
  bind:checked
  bind:indeterminate
  data-slot="menubar-checkbox-item"
  data-inset={inset}
  class={cn(menuItem, className)}
  {@attach ripple}
  {...restProps}
>
  {#snippet children({ indeterminate })}
    <span data-slot="menubar-checkbox-item-indicator" class={menuItemIndicator}>
      <Icon icon={indeterminate ? removeIcon : checkIcon} />
    </span>
    {@render childrenProp?.()}
  {/snippet}
</MenubarPrimitive.CheckboxItem>
