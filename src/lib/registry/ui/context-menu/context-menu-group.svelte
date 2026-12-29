<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';
  import { menuGroup } from '#lib/components/ui/dropdown-menu/menu.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: ContextMenuPrimitive.GroupProps = $props();
</script>

<ContextMenuPrimitive.Group
  bind:ref
  data-slot="context-menu-group"
  class={cn(menuGroup, className)}
  {...restProps}
/>
