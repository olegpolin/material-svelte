<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLHeadingElement>> = $props();
</script>

<h1
  bind:this={ref}
  data-slot="app-bar-title"
  class={cn(
    'type-title-lg group-data-[size=large]/app-bar-content:type-display-sm group-data-[size=medium]/app-bar-content:type-headline-md group-data-[size=small]/app-bar-content:truncate',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</h1>
