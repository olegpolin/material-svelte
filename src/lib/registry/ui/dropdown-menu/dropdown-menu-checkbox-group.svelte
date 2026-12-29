<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';
  import { menuGroup } from './menu.js';

  let {
    ref = $bindable(null),
    class: className,
    value = $bindable([]),
    ...restProps
  }: DropdownMenuPrimitive.CheckboxGroupProps = $props();
</script>

<DropdownMenuPrimitive.CheckboxGroup
  bind:ref
  bind:value
  data-slot="dropdown-menu-checkbox-group"
  class={cn(menuGroup, className)}
  {...restProps}
/>
