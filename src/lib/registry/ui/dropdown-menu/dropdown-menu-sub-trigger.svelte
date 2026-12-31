<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import arrowRightIcon from '@material-symbols/svg-600/rounded/arrow_right.svg?raw';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';
  import { menuItem } from './menu.js';

  let {
    ref = $bindable(null),
    class: className,
    inset,
    children,
    ...restProps
  }: DropdownMenuPrimitive.SubTriggerProps & {
    inset?: boolean;
  } = $props();
</script>

<DropdownMenuPrimitive.SubTrigger
  bind:ref
  data-slot="dropdown-menu-sub-trigger"
  data-inset={inset}
  class={cn(menuItem, className)}
  {@attach ripple}
  {...restProps}
>
  {@render children?.()}
  <Icon icon={arrowRightIcon} class="ms-auto rtl:rotate-180" />
</DropdownMenuPrimitive.SubTrigger>
