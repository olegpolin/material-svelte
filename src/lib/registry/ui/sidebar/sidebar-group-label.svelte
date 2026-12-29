<script lang="ts">
  import type { Snippet } from 'svelte';
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    children,
    child,
    class: className,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> & {
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const mergedProps = $derived({
    class: cn(
      'flex h-12 shrink-0 items-center gap-3 rounded-full px-4 focus-ring type-title-sm whitespace-nowrap text-on-surface-variant transition-[margin,opacity] spring outline-none group-data-[collapsible=icon]:-mt-12 group-data-[collapsible=icon]:opacity-0 [&>svg]:shrink-0',
      className,
    ),
    'data-slot': 'sidebar-group-label',
    'data-sidebar': 'group-label',
    ...restProps,
  });
</script>

{#if child}
  {@render child({ props: mergedProps })}
{:else}
  <div bind:this={ref} {...mergedProps}>
    {@render children?.()}
  </div>
{/if}
