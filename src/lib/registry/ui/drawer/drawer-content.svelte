<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { Drawer as DrawerPrimitive } from 'vaul-svelte';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import DrawerOverlay from './drawer-overlay.svelte';
  import DrawerPortal from './drawer-portal.svelte';

  let {
    ref = $bindable(null),
    class: className,
    portalProps,
    showHandle = true,
    children,
    ...restProps
  }: DrawerPrimitive.ContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DrawerPortal>>;
    /** Show the drag handle of a bottom drawer. */
    showHandle?: boolean;
  } = $props();
</script>

<DrawerPortal {...portalProps}>
  <DrawerOverlay />
  <!-- The styles of Vaul are not in a layer, so its motion can only be changed with `!`. -->
  <DrawerPrimitive.Content
    bind:ref
    data-slot="drawer-content"
    class={cn(
      'group/drawer-content fixed z-50 flex flex-col bg-surface-container-low text-on-surface shadow-xs spring! outline-none [animation-duration:435ms]! [animation-timing-function:var(--ease-spring)]! data-[vaul-drawer-direction=bottom]:inset-x-0 data-[vaul-drawer-direction=bottom]:bottom-0 data-[vaul-drawer-direction=bottom]:mx-auto data-[vaul-drawer-direction=bottom]:max-h-[calc(100dvh-4.5rem)] data-[vaul-drawer-direction=bottom]:max-w-160 data-[vaul-drawer-direction=bottom]:rounded-t-2xl data-[vaul-drawer-direction=left]:inset-y-0 data-[vaul-drawer-direction=left]:left-0 data-[vaul-drawer-direction=left]:w-[calc(100%-3.5rem)] data-[vaul-drawer-direction=left]:max-w-100 data-[vaul-drawer-direction=left]:rounded-r-lg data-[vaul-drawer-direction=right]:inset-y-0 data-[vaul-drawer-direction=right]:right-0 data-[vaul-drawer-direction=right]:w-[calc(100%-3.5rem)] data-[vaul-drawer-direction=right]:max-w-100 data-[vaul-drawer-direction=right]:rounded-l-lg data-[vaul-drawer-direction=top]:inset-x-0 data-[vaul-drawer-direction=top]:top-0 data-[vaul-drawer-direction=top]:mx-auto data-[vaul-drawer-direction=top]:max-h-[calc(100dvh-4.5rem)] data-[vaul-drawer-direction=top]:max-w-160 data-[vaul-drawer-direction=top]:rounded-b-2xl motion-reduce:animate-none! data-closed:[animation-duration:150ms]! data-closed:[animation-timing-function:var(--ease-effects)]!',
      className,
    )}
    {...restProps}
  >
    {#if showHandle}
      <DrawerPrimitive.Handle
        data-slot="drawer-handle"
        class="hidden! h-12! w-full! shrink-0 bg-transparent! opacity-100! group-data-[vaul-drawer-direction=bottom]/drawer-content:block!"
      >
        <span
          class="absolute top-1/2 left-1/2 h-1 w-8 -translate-1/2 rounded-full bg-on-surface-variant"
        ></span>
      </DrawerPrimitive.Handle>
    {/if}
    {@render children?.()}
  </DrawerPrimitive.Content>
</DrawerPortal>
