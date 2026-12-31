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
  data-slot="message-header"
  class={cn(
    'flex max-w-full min-w-0 items-center px-4 type-label-md text-on-surface-variant group-has-[[data-slot=bubble][data-variant=text]]/message:px-0',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
