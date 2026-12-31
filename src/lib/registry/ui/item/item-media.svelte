<script lang="ts" module>
  import type { HTMLAttributes } from 'svelte/elements';
  import { type VariantProps, tv } from 'tailwind-variants';
  import { cn, type WithElementRef } from '#lib/utils.js';

  export const itemMediaVariants = tv({
    base: 'flex shrink-0 items-center justify-center gap-2 text-on-surface-variant group-data-selected/item:text-inherit group-data-disabled/item:text-inherit [&_svg]:pointer-events-none',
    variants: {
      variant: {
        default: '',
        icon: "[&_svg:not([class*='size-'])]:size-5",
        image:
          'size-14 overflow-hidden rounded-sm group-data-[size=sm]/item:size-10 group-data-[size=xs]/item:size-8 [&_img]:size-full [&_img]:object-cover',
        video:
          'h-14 w-25 overflow-hidden rounded-sm [&_:is(img,video)]:size-full [&_:is(img,video)]:object-cover',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type ItemMediaVariant = VariantProps<typeof itemMediaVariants>['variant'];
</script>

<script lang="ts">
  let {
    ref = $bindable(null),
    class: className,
    children,
    variant = 'default',
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & { variant?: ItemMediaVariant } = $props();
</script>

<div
  bind:this={ref}
  data-slot="item-media"
  data-variant={variant}
  class={cn(itemMediaVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>
