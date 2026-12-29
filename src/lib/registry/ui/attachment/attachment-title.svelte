<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> = $props();
</script>

<span
  bind:this={ref}
  data-slot="attachment-title"
  class={cn(
    'block max-w-full min-w-0 truncate type-title-sm group-data-[size=xs]/attachment:type-label-md group-data-[state=processing]/attachment:shimmer group-data-[state=uploading]/attachment:shimmer',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>
