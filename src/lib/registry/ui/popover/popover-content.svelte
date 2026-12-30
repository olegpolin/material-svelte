<script lang="ts">
  import { Popover as PopoverPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import PopoverPortal from './popover-portal.svelte';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    sideOffset = 4,
    align = 'center',
    portalProps,
    ...restProps
  }: PopoverPrimitive.ContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof PopoverPortal>>;
  } = $props();
</script>

<PopoverPortal {...portalProps}>
  <PopoverPrimitive.Content
    bind:ref
    data-slot="popover-content"
    {sideOffset}
    {align}
    collisionPadding={8}
    class={cn(
      'z-50 flex w-72 max-w-(--bits-popover-content-available-width) origin-(--bits-popover-content-transform-origin) flex-col gap-3 rounded-md bg-surface-container px-4 py-3 type-body-md text-on-surface-variant shadow-sm spring-fast outline-none motion-reduce:animate-none! data-open:animate-in data-open:fade-in-0 data-open:zoom-in-80 data-closed:animate-out data-closed:effects-fast data-closed:fade-out-0 data-closed:zoom-out-80',
      className,
    )}
    {...restProps}
  />
</PopoverPortal>
