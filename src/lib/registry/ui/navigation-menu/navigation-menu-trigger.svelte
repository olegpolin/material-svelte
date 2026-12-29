<script lang="ts" module>
  import { tv } from 'tailwind-variants';
  import { cn } from '#lib/utils.js';

  export const navigationMenuTriggerStyle = tv({
    base: 'group/navigation-menu-trigger state-layer touch-target inline-flex h-10 w-max cursor-pointer items-center justify-center gap-1 rounded-full px-4 type-label-lg text-on-surface-variant focus-ring transition-[background-color,color] effects outline-none select-none disabled:pointer-events-none disabled:text-on-surface/38 data-open:bg-secondary-container data-open:text-on-secondary-container',
  });
</script>

<script lang="ts">
  import arrowDropDownIcon from '@material-symbols/svg-600/rounded/arrow_drop_down.svg?raw';
  import { NavigationMenu as NavigationMenuPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: NavigationMenuPrimitive.TriggerProps = $props();
</script>

<NavigationMenuPrimitive.Trigger
  bind:ref
  data-slot="navigation-menu-trigger"
  class={cn(navigationMenuTriggerStyle(), className)}
  {@attach ripple}
  {...restProps}
>
  {@render children?.()}
  <Icon
    icon={arrowDropDownIcon}
    class="-me-1 size-5 transition-transform spring-fast group-data-open/navigation-menu-trigger:rotate-180"
  />
</NavigationMenuPrimitive.Trigger>
