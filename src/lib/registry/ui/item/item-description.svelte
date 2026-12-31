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
  data-slot="item-description"
  class={cn(
    'line-clamp-2 type-body-md text-on-surface-variant group-data-selected/item:text-inherit group-data-[size=xs]/item:type-body-sm group-data-disabled/item:text-inherit [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</p>
