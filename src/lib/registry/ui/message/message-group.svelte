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
  data-slot="message-group"
  class={cn(
    'flex min-w-0 flex-col gap-0.5 *:not-first:[--bubble-top:4px] *:not-last:[--bubble-bottom:4px]',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
