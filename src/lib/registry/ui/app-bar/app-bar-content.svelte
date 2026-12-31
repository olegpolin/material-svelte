<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';
  import { getAppBar } from './context.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

  const appBar = getAppBar();
  const collapses = $derived(appBar.size !== 'small');
  const contentClass =
    'group/app-bar-content flex flex-col group-data-centered/app-bar:items-center group-data-centered/app-bar:text-center';
  const smallClass =
    'sticky top-0 col-start-2 row-span-2 row-start-1 h-16 min-w-0 justify-center self-start pe-2 first:ps-4 group-data-centered/app-bar:px-2';
</script>

{#if collapses}
  <div
    aria-hidden="true"
    data-size="small"
    class={cn(contentClass, smallClass, 'collapsed opacity-0', className)}
  >
    {@render children?.()}
  </div>
{/if}
<div
  bind:this={ref}
  data-slot="app-bar-content"
  data-size={appBar.size}
  class={cn(
    contentClass,
    collapses
      ? 'expanded col-span-full row-start-2 px-4 pb-3 has-data-[slot=app-bar-subtitle]:data-[size=large]:pb-5 has-data-[slot=app-bar-subtitle]:data-[size=medium]:pb-4'
      : smallClass,
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</div>

<style>
  @supports (animation-timeline: scroll()) {
    .collapsed,
    .expanded {
      animation: hide linear both;
      animation-timeline: scroll();
      animation-range: 0px var(--app-bar-collapse);
    }

    .collapsed {
      animation-name: show;
      animation-timing-function: cubic-bezier(0.8, 0, 0.8, 0.15);
    }
  }

  @keyframes show {
    to {
      opacity: 1;
    }
  }

  /* The clip keeps the title out of the row above it. */
  @keyframes hide {
    from {
      clip-path: inset(0);
    }
    to {
      clip-path: inset(100% 0 0);
      opacity: 0;
    }
  }
</style>
