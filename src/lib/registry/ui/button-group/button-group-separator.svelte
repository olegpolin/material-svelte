<script lang="ts">
  import { Separator } from '#lib/components/ui/separator/index.js';
  import { cn } from '#lib/utils.js';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    orientation = 'vertical',
    ...restProps
  }: ComponentProps<typeof Separator> = $props();
</script>

<Separator
  bind:ref
  data-slot="button-group-separator"
  {orientation}
  class={cn(
    'relative self-stretch bg-outline-variant data-horizontal:mx-2 data-horizontal:w-auto data-vertical:my-2 data-vertical:h-auto',
    className,
  )}
  {...restProps}
/>
