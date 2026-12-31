<script lang="ts">
  import { ContextMenu as ContextMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';
  import type { WithoutChildrenOrChild } from '#lib/utils.js';
  import { menuVariants, type MenuVariant } from '#lib/components/ui/dropdown-menu/menu.js';
  import ContextMenuPortal from './context-menu-portal.svelte';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    portalProps,
    class: className,
    variant = 'standard',
    ...restProps
  }: ContextMenuPrimitive.ContentProps & {
    variant?: MenuVariant;
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof ContextMenuPortal>>;
  } = $props();
</script>

<ContextMenuPortal {...portalProps}>
  <ContextMenuPrimitive.Content
    bind:ref
    data-slot="context-menu-content"
    collisionPadding={8}
    class={cn(menuVariants({ variant }), className)}
    {...restProps}
  />
</ContextMenuPortal>
