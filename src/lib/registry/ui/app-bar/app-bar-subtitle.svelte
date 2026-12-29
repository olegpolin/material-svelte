<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLParagraphElement>> = $props();
</script>

<p
  bind:this={ref}
  data-slot="app-bar-subtitle"
  class={cn(
    'type-label-md text-on-surface-variant group-data-[size=large]/app-bar-content:type-title-md group-data-[size=medium]/app-bar-content:type-label-lg group-data-[size=small]/app-bar-content:truncate',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</p>
