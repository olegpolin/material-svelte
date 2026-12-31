<script lang="ts">
  import { Drawer as DrawerPrimitive } from 'vaul-svelte';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: DrawerPrimitive.OverlayProps = $props();
</script>

<DrawerPrimitive.Overlay
  bind:ref
  data-slot="drawer-overlay"
  class={cn(
    'fixed inset-0 z-50 bg-scrim/32 effects! [animation-duration:231ms]! [animation-timing-function:var(--ease-effects)]!',
    className,
  )}
  {...restProps}
/>
