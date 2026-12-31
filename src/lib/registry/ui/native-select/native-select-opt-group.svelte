<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLOptgroupAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLOptgroupAttributes> = $props();
</script>

<optgroup
  bind:this={ref}
  data-slot="native-select-optgroup"
  class={cn('bg-surface-container-low text-on-surface', className)}
  {...restProps}
>
  {@render children?.()}
</optgroup>
