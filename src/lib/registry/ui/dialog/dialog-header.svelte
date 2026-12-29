<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();
</script>

<div
  bind:this={ref}
  data-slot="dialog-header"
  class={cn(
    'flex flex-col gap-4 group-has-[>[data-slot=dialog-close]]/dialog-content:pe-10 [&>svg]:self-center [&>svg]:text-secondary [&>svg~[data-slot=dialog-title]]:text-center',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
