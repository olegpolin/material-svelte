<script lang="ts">
  import type { Snippet } from 'svelte';
  import { createAttachmentKey } from 'svelte/attachments';
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    href = undefined,
    child,
    children,
    ...restProps
  }: WithElementRef<HTMLAnchorAttributes> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const rippleKey = createAttachmentKey();

  const attrs = $derived({
    'data-slot': 'breadcrumb-link',
    class: cn(
      'state-layer touch-target inline-flex cursor-pointer items-center gap-1 rounded-sm px-2 py-1.5 focus-ring outline-none [&_svg]:size-5',
      className,
    ),
    href,
    [rippleKey]: ripple,
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: attrs })}
{:else}
  <a bind:this={ref} {...attrs}>
    {@render children?.()}
  </a>
{/if}
