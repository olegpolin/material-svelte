<script lang="ts" module>
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import { type VariantProps, tv } from 'tailwind-variants';
  import { cn, type WithElementRef } from '#lib/utils.js';

  export const buttonVariants = tv({
    base: "group/button state-layer touch-target inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--corner) whitespace-nowrap focus-ring transition-[border-radius,box-shadow,background-color,color] effects outline-none select-none [--corner:var(--corner-rest)] not-disabled:active:[--corner:var(--corner-pressed)] disabled:cursor-default disabled:text-on-surface/38 disabled:shadow-none aria-disabled:pointer-events-none aria-disabled:text-on-surface/38 aria-disabled:shadow-none [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-(--icon-size)",
    variants: {
      variant: {
        filled: 'bg-primary text-on-primary hover:not-active:shadow-xs',
        tonal: 'bg-secondary-container text-on-secondary-container hover:not-active:shadow-xs',
        elevated: 'bg-surface-container-low text-primary shadow-xs hover:not-active:shadow-sm',
        outlined: 'text-on-surface-variant inset-ring inset-ring-outline-variant',
        text: 'text-primary',
        error: 'bg-error text-on-error',
      },
      size: {
        xs: 'h-8 gap-1 px-3 type-label-lg [--icon-size:20px]',
        sm: 'h-10 gap-2 px-4 type-label-lg [--icon-size:20px]',
        md: 'h-14 gap-2 px-6 type-title-md [--icon-size:24px]',
        lg: 'h-24 gap-3 px-12 type-headline-sm [--icon-size:32px]',
        xl: 'h-34 gap-4 px-16 type-headline-lg [--icon-size:40px]',
        'icon-xs': 'size-8 [--icon-size:20px] data-[width=narrow]:w-7 data-[width=wide]:w-10',
        'icon-sm': 'size-10 [--icon-size:24px] data-[width=narrow]:w-8 data-[width=wide]:w-13',
        'icon-md': 'size-14 [--icon-size:24px] data-[width=narrow]:w-12 data-[width=wide]:w-18',
        'icon-lg': 'size-24 [--icon-size:32px] data-[width=narrow]:w-16 data-[width=wide]:w-32',
        'icon-xl': 'size-34 [--icon-size:40px] data-[width=narrow]:w-26 data-[width=wide]:w-46',
      },
      shape: {
        round: '[--corner-rest:var(--corner-full)]',
        square: '[--corner-rest:var(--corner-square)]',
      },
    },
    compoundVariants: [
      // Full corners are half the height instead of `rounded-full`, so that they can morph.
      {
        size: ['xs', 'icon-xs'],
        class:
          '[--corner-full:16px] [--corner-inner:8px] [--corner-pressed:8px] [--corner-square:12px]',
      },
      {
        size: ['sm', 'icon-sm'],
        class:
          '[--corner-full:20px] [--corner-inner:8px] [--corner-pressed:8px] [--corner-square:12px]',
      },
      {
        size: ['md', 'icon-md'],
        class:
          '[--corner-full:28px] [--corner-inner:8px] [--corner-pressed:12px] [--corner-square:16px]',
      },
      {
        size: ['lg', 'icon-lg'],
        class:
          '[--corner-full:48px] [--corner-inner:16px] [--corner-pressed:16px] [--corner-square:28px]',
      },
      {
        size: ['xl', 'icon-xl'],
        class:
          '[--corner-full:68px] [--corner-inner:20px] [--corner-pressed:16px] [--corner-square:28px]',
      },
      { variant: 'outlined', size: ['lg', 'icon-lg'], class: 'inset-ring-2' },
      { variant: 'outlined', size: ['xl', 'icon-xl'], class: 'inset-ring-3' },
      {
        variant: 'text',
        size: ['icon-xs', 'icon-sm', 'icon-md', 'icon-lg', 'icon-xl'],
        class: 'text-on-surface-variant',
      },
      {
        variant: ['filled', 'tonal', 'elevated', 'error'],
        class: 'disabled:bg-on-surface/10 aria-disabled:bg-on-surface/10',
      },
    ],
    defaultVariants: {
      variant: 'filled',
      size: 'sm',
      shape: 'round',
    },
  });

  export type ButtonVariant = VariantProps<typeof buttonVariants>['variant'];
  export type ButtonSize = VariantProps<typeof buttonVariants>['size'];
  export type ButtonShape = VariantProps<typeof buttonVariants>['shape'];
  export type ButtonWidth = 'narrow' | 'wide';

  export type ButtonProps = WithElementRef<HTMLButtonAttributes> &
    WithElementRef<HTMLAnchorAttributes> & {
      variant?: ButtonVariant;
      size?: ButtonSize;
      shape?: ButtonShape;
      /** Width of an icon button. */
      width?: ButtonWidth;
    };
</script>

<script lang="ts">
  import { ripple } from '#lib/registry/lib/ripple.js';

  let {
    class: className,
    variant = 'filled',
    size = 'sm',
    shape = 'round',
    width,
    ref = $bindable(null),
    href = undefined,
    type = 'button',
    disabled,
    children,
    ...restProps
  }: ButtonProps = $props();
</script>

{#if href}
  <a
    bind:this={ref}
    data-slot="button"
    data-size={size}
    data-width={width}
    class={cn(buttonVariants({ variant, size, shape }), className)}
    href={disabled ? undefined : href}
    aria-disabled={disabled}
    role={disabled ? 'link' : undefined}
    tabindex={disabled ? -1 : undefined}
    {@attach ripple}
    {...restProps}
  >
    {@render children?.()}
  </a>
{:else}
  <button
    bind:this={ref}
    data-slot="button"
    data-size={size}
    data-width={width}
    class={cn(buttonVariants({ variant, size, shape }), className)}
    {type}
    {disabled}
    {@attach ripple}
    {...restProps}
  >
    {@render children?.()}
  </button>
{/if}
