<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';
  import { setAppBar, type AppBarSize } from './context.js';

  let {
    ref = $bindable(null),
    size = 'small',
    centered = false,
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> & {
    /** Medium and large bars collapse to a small bar on scroll. */
    size?: AppBarSize;
    centered?: boolean;
  } = $props();

  // The height before hydration, for a title of one line.
  const initialHeight = $derived({ small: 64, medium: 112, large: 120 }[size]);

  let height = $state<number>();

  setAppBar({
    get size() {
      return size;
    },
  });
</script>

<!-- The bar sticks when only its last 64 pixels are left. -->
<header
  bind:this={ref}
  bind:offsetHeight={height}
  data-slot="app-bar"
  data-size={size}
  data-centered={centered || undefined}
  style:--app-bar-collapse="{(height ?? initialHeight) - 64}px"
  class={cn(
    'app-bar group/app-bar sticky top-[calc(var(--app-bar-collapse)*-1)] z-10 grid w-full shrink-0 grid-cols-[auto_minmax(0,1fr)_auto] grid-rows-[64px] bg-surface text-on-surface data-centered:grid-cols-[1fr_minmax(0,max-content)_1fr]',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</header>

<style>
  @supports (animation-timeline: scroll()) {
    .app-bar {
      animation: scrolled cubic-bezier(0.4, 0, 1, 1) both;
      animation-timeline: scroll();
      animation-range: 0px max(var(--app-bar-collapse), 8px);
    }
  }

  /* The titles cannot cross-fade, so the bar scrolls away. */
  @supports not (animation-timeline: scroll()) {
    .app-bar:not([data-size='small']) {
      position: static;
    }
  }

  @keyframes scrolled {
    to {
      background-color: var(--color-surface-container);
    }
  }
</style>
