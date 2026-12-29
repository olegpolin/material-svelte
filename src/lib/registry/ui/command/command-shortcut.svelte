<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLSpanElement>> = $props();
</script>

<span
  bind:this={ref}
  data-slot="command-shortcut"
  class={cn(
    'ms-auto type-label-lg text-on-surface-variant [unicode-bidi:plaintext] group-data-checked/command-item:text-current group-data-disabled/command-item:text-current',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>
