<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
  import { menuSeparator } from '#lib/components/ui/dropdown-menu/menu.js';
  import { cn } from '#lib/utils.js';
  import type { Separator as SeparatorPrimitive } from 'bits-ui';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: SeparatorPrimitive.RootProps = $props();
</script>

<Separator
  bind:ref
  data-slot="select-separator"
  class={cn(menuSeparator, 'pointer-events-none w-auto!', className)}
  {...restProps}
/>
