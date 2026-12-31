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

<!-- Next to a label inside the field, the text sits on the input's line and hides with the input. -->
<span
  bind:this={ref}
  data-slot="input-group-text"
  class={cn(
    'flex items-center gap-2 type-body-lg transition-opacity effects-fast group-has-data-[slot=text-field-label]/input-group:translate-y-2 group-has-[:placeholder-shown:not(:focus,:autofill)+[data-slot=text-field-label]]/input-group:opacity-0 in-[[data-align^=block]]:type-body-md [&_svg]:pointer-events-none',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</span>
