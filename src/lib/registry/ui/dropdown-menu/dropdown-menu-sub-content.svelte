<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import { menuVariants, type MenuVariant } from './menu.js';
  import DropdownMenuPortal from './dropdown-menu-portal.svelte';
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
  }: DropdownMenuPrimitive.SubContentProps & {
    variant?: MenuVariant;
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DropdownMenuPortal>>;
  } = $props();
</script>

<DropdownMenuPortal {...portalProps}>
  <DropdownMenuPrimitive.SubContent
    bind:ref
    data-slot="dropdown-menu-sub-content"
    {align}
    {alignOffset}
    {sideOffset}
    collisionPadding={8}
    class={cn(menuVariants({ variant }), className)}
    {...restProps}
  />
</DropdownMenuPortal>
