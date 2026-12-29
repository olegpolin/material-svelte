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
  data-slot="trace"
  class={cn(
    'flex w-full min-w-0 flex-col [&>:is(a,button)]:state-layer [&>:is(a,button)]:-mx-3 [&>:is(a,button)]:w-fit [&>:is(a,button)]:max-w-[calc(100%+1.5rem)] [&>:is(a,button)]:min-w-0 [&>:is(a,button)]:cursor-pointer [&>:is(a,button)]:rounded-lg [&>:is(a,button)]:px-3 [&>:is(a,button)]:text-start [&>:is(a,button)]:focus-ring [&>:is(a,button)]:outline-none',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
