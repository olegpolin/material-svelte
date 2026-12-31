<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="navigation-rail-header"
  class={cn(
    'flex shrink-0 flex-col items-start gap-2 *:data-[slot=fab]:ms-5 *:data-[slot=fab]:shadow-none',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
