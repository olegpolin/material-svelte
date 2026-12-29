<script lang="ts">
  import type { Snippet } from 'svelte';
  import { createAttachmentKey } from 'svelte/attachments';
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    type = 'button',
    child,
    ...restProps
  }: WithElementRef<HTMLButtonAttributes> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const rippleKey = createAttachmentKey();

  const mergedProps = $derived({
    class: cn(
      'state-layer absolute! inset-0 z-10 cursor-pointer rounded-[inherit] focus-ring outline-none focus-visible:-outline-offset-3',
      className,
    ),
    'data-slot': 'attachment-trigger',
    [rippleKey]: ripple,
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <button bind:this={ref} {type} {...mergedProps}>
    {@render mergedProps.children?.()}
  </button>
{/if}
