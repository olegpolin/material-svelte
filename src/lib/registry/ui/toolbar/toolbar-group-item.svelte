<script lang="ts">
  import { Toolbar as ToolbarPrimitive } from 'bits-ui';
  import { toggleVariants } from '#lib/components/ui/toggle/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: ToolbarPrimitive.GroupItemProps = $props();
</script>

<ToolbarPrimitive.GroupItem
  bind:ref
  data-slot="toolbar-group-item"
  class={cn(
    toggleVariants({ variant: 'text', size: 'icon-sm' }),
    'text-inherit enabled:data-[state=on]:bg-secondary-container enabled:data-[state=on]:text-on-secondary-container group-data-[color=vibrant]/toolbar:enabled:data-[state=on]:bg-surface-container group-data-[color=vibrant]/toolbar:enabled:data-[state=on]:text-on-surface',
    className,
  )}
  {@attach ripple}
  {...restProps}
/>
