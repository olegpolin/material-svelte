<script lang="ts" module>
  export type TraceLineStatus = 'running' | 'error' | 'pending';
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    status,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> & {
    status?: TraceLineStatus;
  } = $props();
</script>

<span
  bind:this={ref}
  data-slot="trace-line"
  data-status={status}
  class={cn(
    'flex min-h-8 w-fit max-w-full min-w-0 items-center gap-2 type-label-lg text-on-surface-variant data-[status=error]:text-error data-[status=pending]:opacity-80 data-[status=running]:*:data-[slot=trace-title]:shimmer',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>
