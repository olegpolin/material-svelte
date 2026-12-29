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
  data-slot="code-block-footer"
  class={cn(
    'flex min-w-0 shrink-0 items-center gap-2 px-4 pb-3 type-body-md text-on-surface-variant group-data-[size=sm]/code-block:px-3 group-data-[size=sm]/code-block:pb-2',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
