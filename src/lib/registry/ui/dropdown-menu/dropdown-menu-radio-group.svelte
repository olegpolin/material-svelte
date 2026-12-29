<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';
  import { menuGroup } from './menu.js';

  let {
    ref = $bindable(null),
    class: className,
    value = $bindable(),
    ...restProps
  }: DropdownMenuPrimitive.RadioGroupProps = $props();
</script>

<DropdownMenuPrimitive.RadioGroup
  bind:ref
  bind:value
  data-slot="dropdown-menu-radio-group"
  class={cn(menuGroup, className)}
  {...restProps}
/>
