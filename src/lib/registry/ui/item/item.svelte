<script lang="ts" module>
  import type { Snippet } from 'svelte';
  import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
  import { type VariantProps, tv } from 'tailwind-variants';
  import { cn, type WithElementRef } from '#lib/utils.js';

  export const itemVariants = tv({
    // `--item-corner` is the shape of a state. It wins over the resting shape.
    base: 'group/item flex w-full flex-wrap items-center rounded-t-[var(--item-corner,var(--item-top))] rounded-b-[var(--item-corner,var(--item-bottom))] text-start text-on-surface transition-[border-radius,background-color,color] spring-fast outline-none data-selected:bg-secondary-container data-selected:text-on-secondary-container data-selected:[--item-corner:16px] data-disabled:text-on-surface/38',
    variants: {
      variant: {
        standard: '[--item-bottom:4px] [--item-top:4px]',
        segmented:
          'bg-surface-container [--item-bottom:16px] [--item-top:16px] in-data-[slot=item-group]:not-first:[--item-top:4px] in-data-[slot=item-group]:not-last:[--item-bottom:4px]',
      },
      size: {
        default:
          'min-h-14 gap-3 px-4 py-3 has-data-[slot=item-description]:min-h-18 has-data-[slot=item-overline]:has-data-[slot=item-description]:min-h-22 has-data-[slot=item-overline]:has-data-[slot=item-description]:items-start',
        sm: 'min-h-12 gap-3 px-4 py-2',
        xs: 'min-h-10 gap-3 px-3 py-1.5 in-data-[slot=dropdown-menu-content]:min-h-0 in-data-[slot=dropdown-menu-content]:p-0',
      },
      interactive: {
        true: 'state-layer cursor-pointer focus-ring not-data-disabled:hover:[--item-corner:12px] focus-visible:z-10 focus-visible:[--item-corner:16px] not-data-disabled:active:[--item-corner:16px] data-disabled:cursor-default',
      },
    },
    defaultVariants: {
      variant: 'standard',
      size: 'default',
    },
  });

  export type ItemSize = VariantProps<typeof itemVariants>['size'];
  export type ItemVariant = VariantProps<typeof itemVariants>['variant'];
</script>

<script lang="ts">
  import { createAttachmentKey } from 'svelte/attachments';
  import { ripple } from '#lib/registry/lib/ripple.js';

  let {
    ref = $bindable(null),
    class: className,
    child,
    children,
    variant = 'standard',
    size = 'default',
    selected = false,
    disabled = false,
    href,
    onclick,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> &
    Pick<HTMLAnchorAttributes, 'href' | 'target' | 'rel'> & {
      /** Renders another interactive element, for example a `<label>`. */
      child?: Snippet<[{ props: Record<string, unknown> }]>;
      variant?: ItemVariant;
      size?: ItemSize;
      selected?: boolean;
      disabled?: boolean;
    } = $props();

  const interactive = $derived(!!(href || onclick || child));
  const rippleKey = createAttachmentKey();

  const mergedProps = $derived({
    class: cn(itemVariants({ variant, size, interactive }), className),
    'data-slot': 'item',
    'data-variant': variant,
    'data-size': size,
    'data-selected': selected || undefined,
    'data-disabled': disabled || undefined,
    href: disabled ? undefined : href,
    onclick,
    ...(interactive && !disabled && { [rippleKey]: ripple }),
    ...restProps,
  });
</script>

<!-- An item with `href` is a link and an item with `onclick` is a button. -->
{#if child}
  {@render child({ props: mergedProps })}
{:else if href}
  <a bind:this={ref} aria-disabled={disabled || undefined} {...mergedProps}>
    {@render children?.()}
  </a>
{:else if onclick}
  <button bind:this={ref} type="button" {disabled} {...mergedProps}>
    {@render children?.()}
  </button>
{:else}
  <div bind:this={ref} {...mergedProps}>
    {@render children?.()}
  </div>
{/if}
