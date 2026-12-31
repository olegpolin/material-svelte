<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import arrowRightIcon from '@material-symbols/svg-600/rounded/arrow_right.svg?raw';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChild } from '#lib/utils.js';
  import { menuItem } from '#lib/components/ui/dropdown-menu/menu.js';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    children,
    ...restProps
  }: WithoutChild<MenubarPrimitive.SubTriggerProps> & {
    inset?: boolean;
  } = $props();
</script>

<MenubarPrimitive.SubTrigger
  bind:ref
  data-slot="menubar-sub-trigger"
  data-inset={inset}
  class={cn(menuItem, className)}
  {@attach ripple}
  {...restProps}
>
  {@render children?.()}
  <Icon icon={arrowRightIcon} class="ms-auto rtl:rotate-180" />
</MenubarPrimitive.SubTrigger>
