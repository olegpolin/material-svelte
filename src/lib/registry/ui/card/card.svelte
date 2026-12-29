<script lang="ts" module>
  import type { HTMLAnchorAttributes, HTMLAttributes } from 'svelte/elements';
  import { type VariantProps, tv } from 'tailwind-variants';
  import { cn, type WithElementRef } from '#lib/utils.js';

  export const cardVariants = tv({
    base: 'group/card flex flex-col gap-(--card-spacing) overflow-hidden rounded-md py-(--card-spacing) text-start type-body-md text-on-surface [--card-spacing:--spacing(4)] has-[>:is(img,video):first-child]:pt-0 has-[>:is(img,video):last-child]:pb-0 data-[size=sm]:[--card-spacing:--spacing(3)]',
    variants: {
      variant: {
        elevated: 'bg-surface-container-low shadow-xs',
        filled: 'bg-surface-container-highest',
        outlined: 'border border-outline-variant bg-surface',
      },
      interactive: {
        true: 'state-layer focus-ring cursor-pointer transition-shadow effects outline-none disabled:cursor-default disabled:text-on-surface/38',
      },
    },
    compoundVariants: [
      {
        variant: 'elevated',
        interactive: true,
        class: 'hover:shadow-sm active:shadow-xs disabled:bg-surface/38 disabled:shadow-xs',
      },
      {
        variant: 'filled',
        interactive: true,
        class:
          'hover:shadow-xs active:shadow-none disabled:bg-surface-container-highest/38 disabled:shadow-none',
      },
      {
        variant: 'outlined',
        interactive: true,
        class:
          'hover:shadow-xs focus-visible:border-on-surface active:shadow-none disabled:border-outline/12 disabled:shadow-none',
      },
    ],
    defaultVariants: {
      variant: 'filled',
    },
  });

  export type CardVariant = VariantProps<typeof cardVariants>['variant'];
</script>

<script lang="ts">
  import { ripple } from '#lib/registry/lib/ripple.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    variant = 'filled',
    size = 'default',
    href,
    onclick,
    disabled,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> &
    Pick<HTMLAnchorAttributes, 'href' | 'target' | 'rel'> & {
      variant?: CardVariant;
      size?: 'default' | 'sm';
      /** Disables a card with `onclick`. */
      disabled?: boolean;
    } = $props();

  const interactive = $derived(!!(href || onclick));
</script>

<!-- A card with `href` is a link and a card with `onclick` is a button. -->
<svelte:element
  this={href ? 'a' : onclick ? 'button' : 'div'}
  bind:this={ref}
  data-slot="card"
  data-size={size}
  type={onclick && !href ? 'button' : undefined}
  disabled={onclick && !href ? disabled : undefined}
  {href}
  {onclick}
  class={cn(cardVariants({ variant, interactive }), className)}
  {@attach interactive && ripple}
  {...restProps}
>
  {@render children?.()}
</svelte:element>
