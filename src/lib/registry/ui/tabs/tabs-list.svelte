<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const tabsListVariants = tv({
    // The divider is a shadow, so that it stays in place while the tabs scroll.
    base: 'group/tabs-list relative no-scrollbar flex shrink-0 scroll-smooth [anchor-scope:all] motion-reduce:scroll-auto data-horizontal:w-full data-horizontal:overflow-x-auto data-horizontal:shadow-[inset_0_-1px_var(--color-outline-variant)] data-vertical:flex-col data-vertical:shadow-[inset_-1px_0_var(--color-outline-variant)] data-vertical:rtl:shadow-[inset_1px_0_var(--color-outline-variant)]',
    variants: {
      variant: {
        primary: '[--indicator-anchor:--tab-label] [--indicator-size:3px]',
        secondary: '[--indicator-anchor:--tab] [--indicator-size:2px]',
      },
    },
    defaultVariants: {
      variant: 'primary',
    },
  });

  export type TabsListVariant = VariantProps<typeof tabsListVariants>['variant'];
</script>

<script lang="ts">
  import { Tabs as TabsPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    variant = 'primary',
    class: className,
    children,
    ...restProps
  }: TabsPrimitive.ListProps & {
    variant?: TabsListVariant;
  } = $props();
</script>

<TabsPrimitive.List
  bind:ref
  data-slot="tabs-list"
  data-variant={variant}
  class={cn(tabsListVariants({ variant }), className)}
  onfocusin={(event) =>
    (event.target as HTMLElement).scrollIntoView({ block: 'nearest', inline: 'center' })
  }
  {...restProps}
>
  {@render children?.()}
  <span
    data-slot="tabs-indicator"
    aria-hidden="true"
    class="pointer-events-none absolute hidden bg-primary transition-[inset] spring [position-anchor:var(--indicator-anchor)] group-data-horizontal/tabs-list:right-[anchor(right)] group-data-horizontal/tabs-list:bottom-0 group-data-horizontal/tabs-list:left-[anchor(left)] group-data-horizontal/tabs-list:h-(--indicator-size) group-data-[variant=primary]/tabs-list:group-data-horizontal/tabs-list:mx-0.5 group-data-[variant=primary]/tabs-list:group-data-horizontal/tabs-list:rounded-t-[3px] group-data-vertical/tabs-list:end-0 group-data-vertical/tabs-list:top-[anchor(top)] group-data-vertical/tabs-list:bottom-[anchor(bottom)] group-data-vertical/tabs-list:w-(--indicator-size) group-data-[variant=primary]/tabs-list:group-data-vertical/tabs-list:rounded-s-[3px] supports-[anchor-scope:all]:block"
  ></span>
</TabsPrimitive.List>
