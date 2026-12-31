<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import { menuVariants, type MenuVariant } from '#lib/components/ui/dropdown-menu/menu.js';
  import MenubarPortal from './menubar-portal.svelte';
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
  }: MenubarPrimitive.SubContentProps & {
    variant?: MenuVariant;
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof MenubarPortal>>;
  } = $props();
</script>

<MenubarPortal {...portalProps}>
  <MenubarPrimitive.SubContent
    bind:ref
    data-slot="menubar-sub-content"
    {align}
    {alignOffset}
    {sideOffset}
    collisionPadding={8}
    class={cn(menuVariants({ variant }), className)}
    {...restProps}
  />
</MenubarPortal>
