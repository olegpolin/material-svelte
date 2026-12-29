<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const toolbarVariants = tv({
    base: 'group/toolbar flex shrink-0 items-center data-horizontal:h-16 data-vertical:w-16 data-vertical:flex-col',
    variants: {
      variant: {
        docked:
          'justify-between gap-3 data-horizontal:w-full data-horizontal:px-4 data-vertical:h-full data-vertical:py-4',
        floating:
          'w-fit gap-3 rounded-full shadow-md data-horizontal:px-3 data-vertical:h-fit data-vertical:py-3',
      },
      color: {
        standard: 'bg-surface-container text-on-surface-variant',
        vibrant: 'bg-primary-container text-on-primary-container',
      },
    },
    defaultVariants: {
      variant: 'floating',
      color: 'standard',
    },
  });

  export type ToolbarVariant = VariantProps<typeof toolbarVariants>['variant'];
  export type ToolbarColor = VariantProps<typeof toolbarVariants>['color'];
</script>

<script lang="ts">
  import { Toolbar as ToolbarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    variant = 'floating',
    color = 'standard',
    orientation = 'horizontal',
    class: className,
    ...restProps
  }: Omit<ToolbarPrimitive.RootProps, 'color'> & {
    variant?: ToolbarVariant;
    color?: ToolbarColor;
  } = $props();
</script>

<ToolbarPrimitive.Root
  bind:ref
  {orientation}
  aria-orientation={orientation}
  data-slot="toolbar"
  data-variant={variant}
  data-color={color}
  class={cn(toolbarVariants({ variant, color }), className)}
  {...restProps}
/>
