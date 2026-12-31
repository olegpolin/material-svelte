<script lang="ts">
  import { LinkPreview as HoverCardPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import HoverCardPortal from './hover-card-portal.svelte';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    side = 'bottom',
    sideOffset = 4,
    align = 'center',
    portalProps,
    ...restProps
  }: HoverCardPrimitive.ContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof HoverCardPortal>>;
  } = $props();
</script>

<HoverCardPortal {...portalProps}>
  <HoverCardPrimitive.Content
    bind:ref
    data-slot="hover-card-content"
    {side}
    {sideOffset}
    {align}
    class={cn(
      'z-50 flex w-72 origin-(--bits-link-preview-content-transform-origin) flex-col gap-3 rounded-md bg-surface-container px-4 py-3 type-body-md text-on-surface-variant shadow-sm spring-fast outline-none motion-reduce:animate-none! data-open:animate-in data-open:fade-in-0 data-open:zoom-in-80 data-closed:animate-out data-closed:effects-fast data-closed:fade-out-0 data-closed:zoom-out-80',
      className,
    )}
    {...restProps}
  />
</HoverCardPortal>
