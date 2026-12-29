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
  data-slot="avatar-badge"
  class={cn(
    'absolute end-0 bottom-0 z-10 inline-flex size-2.5 items-center justify-center rounded-full bg-primary text-on-primary ring-2 ring-surface select-none group-data-[size=lg]/avatar:size-3.5 group-data-[size=xs]/avatar:size-2 has-[svg]:size-4 group-data-[size=lg]/avatar:has-[svg]:size-5 [&>svg]:size-3 group-data-[size=lg]/avatar:[&>svg]:size-4',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>
