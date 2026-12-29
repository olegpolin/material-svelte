<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';
  import { menuItem } from './menu.js';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    variant = 'standard',
    ...restProps
  }: DropdownMenuPrimitive.ItemProps & {
    inset?: boolean;
    variant?: 'standard' | 'error';
  } = $props();
</script>

<DropdownMenuPrimitive.Item
  bind:ref
  data-slot="dropdown-menu-item"
  data-inset={inset}
  data-variant={variant}
  class={cn(menuItem, className)}
  {@attach ripple}
  {...restProps}
/>
