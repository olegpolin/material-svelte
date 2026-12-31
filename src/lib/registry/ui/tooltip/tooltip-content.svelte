<script lang="ts">
  import { Tooltip as TooltipPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';
  import type { WithoutChildrenOrChild } from '#lib/utils.js';
  import TooltipPortal from './tooltip-portal.svelte';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    sideOffset = 4,
    side = 'top',
    portalProps,
    ...restProps
  }: TooltipPrimitive.ContentProps & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof TooltipPortal>>;
  } = $props();
</script>

<TooltipPortal {...portalProps}>
  <TooltipPrimitive.Content
    bind:ref
    data-slot="tooltip-content"
    {sideOffset}
    {side}
    class={cn(
      'z-50 inline-flex min-h-6 w-fit max-w-80 min-w-10 origin-(--bits-tooltip-content-transform-origin) items-center justify-center gap-2 rounded-xs bg-inverse-surface px-2 py-1 type-body-sm text-inverse-on-surface spring-fast data-[state$=open]:animate-in data-[state$=open]:fade-in-0 data-[state$=open]:zoom-in-80 motion-reduce:animate-none! data-closed:animate-out data-closed:effects-fast data-closed:fade-out-0 data-closed:zoom-out-80',
      className,
    )}
    {...restProps}
  />
</TooltipPortal>
