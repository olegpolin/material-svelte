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
  data-slot="alert-description"
  class={cn(
    'opacity-90 group-has-[>svg]/alert:col-start-2 [&_a]:underline [&_p:not(:last-child)]:mb-4',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
