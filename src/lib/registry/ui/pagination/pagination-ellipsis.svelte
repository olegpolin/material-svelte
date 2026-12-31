<script lang="ts">
  import moreHorizIcon from '@material-symbols/svg-600/rounded/more_horiz.svg?raw';
  import type { HTMLAttributes } from 'svelte/elements';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn, type WithElementRef, type WithoutChildren } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: WithoutChildren<WithElementRef<HTMLAttributes<HTMLSpanElement>>> = $props();
</script>

<span
  bind:this={ref}
  aria-hidden="true"
  data-slot="pagination-ellipsis"
  class={cn(
    "flex size-10 items-center justify-center text-on-surface-variant [&_svg:not([class*='size-'])]:size-5",
    className,
  )}
  {...restProps}
>
  <Icon icon={moreHorizIcon} />
  <span class="sr-only">More pages</span>
</span>
