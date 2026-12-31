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
  data-slot="alert-dialog-header"
  class={cn(
    'flex flex-col gap-4 has-data-[slot=alert-dialog-media]:*:data-[slot=alert-dialog-title]:text-center',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
