<script lang="ts">
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: NavigationMenuPrimitive.IndicatorProps = $props();
</script>

<NavigationMenuPrimitive.Indicator
  bind:ref
  data-slot="navigation-menu-indicator"
  class={cn(
    'top-full z-1 flex h-2 items-end justify-center overflow-hidden transition-[width,translate,transform] spring data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:animate-in data-[state=visible]:fade-in motion-reduce:animate-none!',
    className,
  )}
  {...restProps}
>
  <div class="relative top-[60%] size-3 rotate-45 rounded-tl-xs bg-surface-container"></div>
</NavigationMenuPrimitive.Indicator>
