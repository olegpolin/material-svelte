<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';
  import { setNavigationRail } from './context.js';

  let {
    ref = $bindable(null),
    expanded = $bindable(false),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> & {
    expanded?: boolean;
  } = $props();

  setNavigationRail({
    get expanded() {
      return expanded;
    },
    set expanded(value) {
      expanded = value;
    },
  });
</script>

<!-- The width follows the widest item, between 220 and 360 pixels. -->
<nav
  bind:this={ref}
  data-slot="navigation-rail"
  data-expanded={expanded}
  aria-label="Main"
  class={cn(
    'group/navigation-rail flex h-full w-max max-w-24 min-w-24 shrink-0 flex-col overflow-hidden bg-surface pt-11 transition-[min-width,max-width] spring data-[expanded=true]:max-w-90 data-[expanded=true]:min-w-55',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</nav>
