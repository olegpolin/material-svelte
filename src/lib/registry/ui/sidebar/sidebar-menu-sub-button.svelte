<script lang="ts">
  import type { Snippet } from 'svelte';
  import { createAttachmentKey } from 'svelte/attachments';
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    children,
    child,
    class: className,
    size = 'md',
    isActive = false,
    ...restProps
  }: WithElementRef<HTMLAnchorAttributes> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
    size?: 'sm' | 'md';
    isActive?: boolean;
  } = $props();

  const rippleKey = createAttachmentKey();

  const mergedProps: Record<string, unknown> = $derived({
    class: cn(
      'flex h-10 min-w-0 cursor-pointer items-center gap-3 state-layer overflow-hidden rounded-full px-4 focus-ring whitespace-nowrap text-on-surface-variant outline-none group-data-[collapsible=icon]:hidden aria-disabled:pointer-events-none aria-disabled:text-on-surface/38 data-active:bg-secondary-container data-active:text-on-secondary-container data-[size=md]:type-label-lg data-[size=sm]:h-8 data-[size=sm]:type-label-md [&>span:last-child]:truncate [&>svg]:size-5 [&>svg]:shrink-0',
      className,
    ),
    'data-slot': 'sidebar-menu-sub-button',
    'data-sidebar': 'menu-sub-button',
    'data-size': size,
    'data-active': isActive,
    'aria-current': isActive ? 'page' : undefined,
    [rippleKey]: ripple,
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <a bind:this={ref} {...mergedProps}>
    {@render children?.()}
  </a>
{/if}
