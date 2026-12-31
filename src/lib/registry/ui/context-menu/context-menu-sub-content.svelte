<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import { menuVariants, type MenuVariant } from '#lib/components/ui/dropdown-menu/menu.js';
  import ContextMenuPortal from './context-menu-portal.svelte';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'standard',
    align = 'start',
    alignOffset = -2,
    sideOffset = 4,
    portalProps,
    ...restProps
  }: ContextMenuPrimitive.SubContentProps & {
    variant?: MenuVariant;
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof ContextMenuPortal>>;
  } = $props();
</script>

<ContextMenuPortal {...portalProps}>
  <ContextMenuPrimitive.SubContent
    bind:ref
    data-slot="context-menu-sub-content"
    {align}
    {alignOffset}
    {sideOffset}
    collisionPadding={8}
    class={cn(menuVariants({ variant }), className)}
    {...restProps}
  />
</ContextMenuPortal>
