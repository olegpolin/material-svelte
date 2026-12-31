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
  data-slot="questionnaire-choice-description"
  class={cn(
    'type-body-md text-on-surface-variant group-data-checked/questionnaire-choice:text-inherit',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>
