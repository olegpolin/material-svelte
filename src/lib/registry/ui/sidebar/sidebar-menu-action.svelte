<script lang="ts">
  import type { Snippet } from 'svelte';
  import { createAttachmentKey } from 'svelte/attachments';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    showOnHover = false,
    children,
    child,
    ...restProps
  }: WithElementRef<HTMLButtonAttributes> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
    showOnHover?: boolean;
  } = $props();

  const rippleKey = createAttachmentKey();

  const mergedProps = $derived({
    class: cn(
      'absolute end-3 top-3 flex size-8 cursor-pointer items-center justify-center state-layer touch-target rounded-full focus-ring text-on-surface-variant outline-none group-data-[collapsible=icon]:hidden [&>svg]:size-5 [&>svg]:shrink-0 peer-data-active/menu-button:text-on-secondary-container peer-data-[size=lg]/menu-button:top-4 peer-data-[size=sm]/menu-button:top-1',
      showOnHover &&
        'transition-opacity effects-fast group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 aria-expanded:opacity-100 md:opacity-0',
      className,
    ),
    'data-slot': 'sidebar-menu-action',
    'data-sidebar': 'menu-action',
    [rippleKey]: ripple,
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <button bind:this={ref} {...mergedProps}>
    {@render children?.()}
  </button>
{/if}
