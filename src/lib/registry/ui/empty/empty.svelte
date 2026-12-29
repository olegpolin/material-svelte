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
  data-slot="empty"
  class={cn(
    'flex w-full min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-2xl p-6 text-center text-balance text-on-surface',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
