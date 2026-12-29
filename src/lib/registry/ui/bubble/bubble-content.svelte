<script lang="ts">
  import type { Snippet } from 'svelte';
  import { createAttachmentKey } from 'svelte/attachments';
  import type { HTMLAttributes } from 'svelte/elements';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    child,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const rippleKey = createAttachmentKey();

  const mergedProps = $derived({
    class: cn(
      // In a group, the corners next to another bubble are smaller.
      'w-fit max-w-full min-w-0 overflow-hidden rounded-xl rounded-ss-[var(--bubble-top,20px)] rounded-es-[var(--bubble-bottom,20px)] px-4 py-2 type-body-lg wrap-break-word transition-[border-radius] spring-fast group-data-[align=end]/bubble:self-end in-[:is([data-slot=bubble],[data-slot=message])[data-align=end]]:rounded-ss-xl in-[:is([data-slot=bubble],[data-slot=message])[data-align=end]]:rounded-se-[var(--bubble-top,20px)] in-[:is([data-slot=bubble],[data-slot=message])[data-align=end]]:rounded-ee-[var(--bubble-bottom,20px)] in-[:is([data-slot=bubble],[data-slot=message])[data-align=end]]:rounded-es-xl [button,a]:state-layer [button,a]:cursor-pointer [button,a]:text-start [button,a]:focus-ring [button,a]:outline-none',
      className,
    ),
    'data-slot': 'bubble-content',
    ...(child && { [rippleKey]: ripple }),
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <div bind:this={ref} {...mergedProps}>
    {@render mergedProps.children?.()}
  </div>
{/if}
