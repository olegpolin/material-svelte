<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';
  import { menuSeparator } from '#lib/components/ui/dropdown-menu/menu.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: MenubarPrimitive.SeparatorProps = $props();
</script>

<MenubarPrimitive.Separator
  bind:ref
  data-slot="menubar-separator"
  class={cn(menuSeparator, className)}
  {...restProps}
/>
