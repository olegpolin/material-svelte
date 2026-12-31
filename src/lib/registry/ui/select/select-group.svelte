<script lang="ts">
  import { Select as SelectPrimitive } from 'bits-ui';
  import { menuGroup } from '#lib/components/ui/dropdown-menu/menu.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: SelectPrimitive.GroupProps = $props();
</script>

<SelectPrimitive.Group
  bind:ref
  data-slot="select-group"
  class={cn(menuGroup, className)}
  {...restProps}
/>
