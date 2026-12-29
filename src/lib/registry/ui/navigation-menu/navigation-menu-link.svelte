<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: NavigationMenuPrimitive.LinkProps = $props();
</script>

<NavigationMenuPrimitive.Link
  bind:ref
  data-slot="navigation-menu-link"
  class={cn(
    "state-layer flex items-center gap-3 rounded-md p-3 type-label-lg text-on-surface focus-ring transition-[background-color,color] effects outline-none in-data-[slot=navigation-menu-content]:focus-visible:outline-offset-0 data-active:bg-secondary-container data-active:text-on-secondary-container [&_p]:type-body-md [&_p]:text-on-surface-variant [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
    className,
  )}
  {@attach ripple}
  {...restProps}
/>
