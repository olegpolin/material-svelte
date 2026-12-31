<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLParagraphElement>> = $props();
</script>

<p
  bind:this={ref}
  data-slot="field-description"
  class={cn(
    'text-start type-body-sm text-on-surface-variant group-has-data-horizontal/field:text-balance group-data-[disabled=true]/field:text-on-surface/38 peer-[*]/text-field:-mt-2 peer-[*]/text-field:px-4 [&>a]:text-primary [&>a]:underline [&>a]:underline-offset-4 [[data-slot=field-legend]+&]:-mt-2',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</p>
