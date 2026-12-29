<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';
  import { menuItem } from '#lib/components/ui/dropdown-menu/menu.js';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    variant = 'standard',
    ...restProps
  }: MenubarPrimitive.ItemProps & {
    inset?: boolean;
    variant?: 'standard' | 'error';
  } = $props();
</script>

<MenubarPrimitive.Item
  bind:ref
  data-slot="menubar-item"
  data-inset={inset}
  data-variant={variant}
  class={cn(menuItem, className)}
  {@attach ripple}
  {...restProps}
/>
