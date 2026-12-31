<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: NavigationMenuPrimitive.ViewportProps = $props();
</script>

<div class="absolute start-0 top-full isolate z-50 flex justify-center">
  <NavigationMenuPrimitive.Viewport
    bind:ref
    data-slot="navigation-menu-viewport"
    class={cn(
      'relative mt-2 w-full origin-top overflow-hidden rounded-lg bg-surface-container text-on-surface shadow-sm transition-[width,height] spring motion-reduce:animate-none! data-open:animate-in data-open:fade-in-0 data-open:zoom-in-90 data-closed:animate-out data-closed:effects-fast data-closed:fade-out-0 data-closed:zoom-out-90',
      'h-[calc(var(--bits-navigation-menu-viewport-height)_+_1rem)] md:w-[calc(var(--bits-navigation-menu-viewport-width)_+_1rem)]',
      className,
    )}
    {...restProps}
  />
</div>
