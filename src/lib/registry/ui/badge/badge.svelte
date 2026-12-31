<script lang="ts" module>
  import type { HTMLAnchorAttributes } from 'svelte/elements';
  import { type VariantProps, tv } from 'tailwind-variants';
  import { cn, type WithElementRef } from '#lib/utils.js';

  export const badgeVariants = tv({
    base: 'inline-flex w-fit shrink-0 items-center justify-center overflow-hidden rounded-full whitespace-nowrap [&>svg]:pointer-events-none',
    variants: {
      variant: {
        error: 'bg-error text-on-error',
        filled: 'bg-primary text-on-primary',
        tonal: 'bg-secondary-container text-on-secondary-container',
        outlined: 'text-on-surface-variant inset-ring inset-ring-outline-variant',
      },
      size: {
        sm: 'h-4 min-w-4 gap-0.5 px-1 type-label-sm empty:size-1.5 empty:min-w-0 empty:p-0 [&>svg]:size-3',
        md: 'h-6 min-w-6 gap-1 px-2 type-label-md has-data-[icon=inline-end]:pe-1.5 has-data-[icon=inline-start]:ps-1.5 [&>svg]:size-4',
      },
    },
    defaultVariants: {
      variant: 'error',
    },
  });

  export type BadgeVariant = VariantProps<typeof badgeVariants>['variant'];
  export type BadgeSize = VariantProps<typeof badgeVariants>['size'];
</script>

<script lang="ts">
  let {
    ref = $bindable(null),
    href,
    class: className,
    variant = 'error',
    size = variant === 'error' ? 'sm' : 'md',
    children,
    ...restProps
  }: WithElementRef<HTMLAnchorAttributes> & {
    variant?: BadgeVariant;
    /** A notification (`sm`) or a status label (`md`). Only the `error` variant is `sm` by default. */
    size?: BadgeSize;
  } = $props();
</script>

<svelte:element
  this={href ? 'a' : 'span'}
  bind:this={ref}
  data-slot="badge"
  {href}
  class={cn(badgeVariants({ variant, size }), href && 'state-layer focus-ring', className)}
  {...restProps}
>
  {@render children?.()}
</svelte:element>
