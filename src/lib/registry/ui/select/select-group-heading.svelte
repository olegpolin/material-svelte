<script lang="ts">
  import { Select as SelectPrimitive } from 'bits-ui';
  import { menuLabel } from '#lib/components/ui/dropdown-menu/menu.js';
  import { cn } from '#lib/utils.js';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: ComponentProps<typeof SelectPrimitive.GroupHeading> = $props();
</script>

<SelectPrimitive.GroupHeading
  bind:ref
  data-slot="select-group-heading"
  class={cn(menuLabel, className)}
  {...restProps}
>
  {@render children?.()}
</SelectPrimitive.GroupHeading>
