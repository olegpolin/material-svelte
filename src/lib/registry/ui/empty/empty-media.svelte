<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const emptyMediaVariants = tv({
    base: 'mb-4 flex shrink-0 items-center justify-center [&_svg]:pointer-events-none [&_svg]:shrink-0',
    variants: {
      variant: {
        default: '',
        icon: "size-24 bg-secondary-container text-on-secondary-container [&_svg:not([class*='size-'])]:size-10",
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type EmptyMediaVariant = VariantProps<typeof emptyMediaVariants>['variant'];
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cookie9Sided } from '#lib/registry/lib/shapes.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    variant = 'default',
    shape = cookie9Sided,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: EmptyMediaVariant;
    /** The shape behind the icon. */
    shape?: string;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="empty-icon"
  data-variant={variant}
  style:clip-path={variant === 'icon' ? shape : undefined}
  class={cn(emptyMediaVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>
