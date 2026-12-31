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
  data-slot="attachment-description"
  class={cn(
    'block max-w-full min-w-0 truncate type-body-sm text-on-surface-variant group-data-[state=error]/attachment:text-inherit',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>
