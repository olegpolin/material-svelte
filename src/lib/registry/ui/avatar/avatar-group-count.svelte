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
  data-slot="avatar-group-count"
  class={cn(
    'relative flex size-10 shrink-0 items-center justify-center rounded-full bg-secondary-container type-title-sm text-on-secondary-container ring-2 ring-surface group-has-data-[size=lg]/avatar-group:size-14 group-has-data-[size=lg]/avatar-group:type-title-md group-has-data-[size=sm]/avatar-group:size-8 group-has-data-[size=sm]/avatar-group:type-label-md group-has-data-[size=xs]/avatar-group:size-6 group-has-data-[size=xs]/avatar-group:type-label-sm [&>svg]:size-5 group-has-data-[size=lg]/avatar-group:[&>svg]:size-6 group-has-data-[size=xs]/avatar-group:[&>svg]:size-4',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>
