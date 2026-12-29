<script lang="ts">
  import { Menubar as MenubarPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: MenubarPrimitive.TriggerProps = $props();
</script>

<MenubarPrimitive.Trigger
  bind:ref
  data-slot="menubar-trigger"
  class={cn(
    'state-layer touch-target flex h-10 cursor-pointer items-center rounded-full px-4 type-label-lg text-on-surface-variant focus-ring transition-[background-color,color] effects outline-none select-none data-open:bg-secondary-container data-open:text-on-secondary-container data-disabled:pointer-events-none data-disabled:text-on-surface/38',
    className,
  )}
  {@attach ripple}
  {...restProps}
/>
