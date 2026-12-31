<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const inputGroupAddonVariants = tv({
    base: 'flex shrink-0 cursor-text items-center gap-2 text-on-surface-variant select-none group-has-[[data-slot=input-group-control]:disabled]/input-group:text-on-surface/38 group-data-[disabled=true]/input-group:text-on-surface/38',
    variants: {
      align: {
        'inline-start':
          'order-first ps-4 has-[>[data-slot=input-group-text]:last-child]:-me-3.5 has-[>button]:-me-2 has-[>button]:ps-2',
        'inline-end':
          'order-last pe-4 has-[>[data-slot=input-group-text]:first-child]:-ms-3.5 has-[>button]:-ms-2 has-[>button]:pe-2 group-has-[[data-slot=input-group-control][aria-invalid=true]]/input-group:[&>svg]:text-error',
        'block-start':
          'order-first w-full px-4 pt-4 has-[>button]:pt-2 has-[>button:first-child]:ps-2 has-[>button:last-child]:pe-2',
        'block-end':
          'order-last w-full px-4 pb-4 has-[>button]:pb-2 has-[>button:first-child]:ps-2 has-[>button:last-child]:pe-2',
      },
    },
    defaultVariants: {
      align: 'inline-start',
    },
  });

  export type InputGroupAddonAlign = VariantProps<typeof inputGroupAddonVariants>['align'];
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    align = 'inline-start',
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    align?: InputGroupAddonAlign;
  } = $props();
</script>

<div
  bind:this={ref}
  role="group"
  data-slot="input-group-addon"
  data-align={align}
  class={cn(inputGroupAddonVariants({ align }), className)}
  onclick={(e) => {
    if ((e.target as HTMLElement).closest('button')) {
      return;
    }
    e.currentTarget.parentElement
      ?.querySelector<HTMLElement>('[data-slot=input-group-control]')
      ?.focus();
  }}
  {...restProps}
>
  {@render children?.()}
</div>
