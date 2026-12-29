<script lang="ts">
  import type { Snippet } from 'svelte';
  import { createAttachmentKey } from 'svelte/attachments';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    child,
    ...restProps
  }: WithElementRef<HTMLButtonAttributes> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const rippleKey = createAttachmentKey();

  const mergedProps = $derived({
    class: cn(
      'absolute end-6 top-4 flex size-8 cursor-pointer items-center justify-center state-layer touch-target rounded-full focus-ring text-on-surface-variant outline-none group-data-[collapsible=icon]:hidden [&>svg]:size-5 [&>svg]:shrink-0',
      className,
    ),
    'data-slot': 'sidebar-group-action',
    'data-sidebar': 'group-action',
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
