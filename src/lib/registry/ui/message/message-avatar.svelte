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
  data-slot="message-avatar"
  class={cn(
    // A footer is below the bubble, so the avatar moves up by its height.
    'flex w-fit min-w-10 shrink-0 items-center justify-center self-end rounded-full group-has-data-[slot=message-footer]/message:-translate-y-5 group-has-[[data-slot=message-footer]_button]/message:-translate-y-11',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
