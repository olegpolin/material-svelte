<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const markerVariants = tv({
    base: "group/marker relative flex min-h-5 w-full items-center gap-2 text-start type-label-lg text-on-surface-variant [&_svg:not([class*='size-'])]:size-5 [button,a]:state-layer [button,a]:-mx-3 [button,a]:min-h-8 [button,a]:w-fit [button,a]:cursor-pointer [button,a]:rounded-full [button,a]:px-3 [button,a]:focus-ring [button,a]:outline-none",
    variants: {
      variant: {
        default: '',
        separator:
          'before:me-2 before:h-px before:min-w-0 before:flex-1 before:bg-outline-variant after:ms-2 after:h-px after:min-w-0 after:flex-1 after:bg-outline-variant',
        border: 'border-b pb-3',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type MarkerVariant = VariantProps<typeof markerVariants>['variant'];
</script>

<script lang="ts">
  import type { Snippet } from 'svelte';
  import { createAttachmentKey } from 'svelte/attachments';
  import type { HTMLAttributes } from 'svelte/elements';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'default',
    child,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: MarkerVariant;
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const rippleKey = createAttachmentKey();

  const mergedProps = $derived({
    class: cn(markerVariants({ variant }), className),
    'data-slot': 'marker',
    'data-variant': variant,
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
