<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const bubbleVariants = tv({
    base: 'group/bubble relative flex w-fit max-w-[80%] min-w-0 flex-col group-data-[align=end]/message:self-end data-[align=end]:self-end data-[variant=text]:max-w-full',
    variants: {
      variant: {
        filled:
          '*:data-[slot=bubble-content]:bg-primary *:data-[slot=bubble-content]:text-on-primary',
        tonal:
          '*:data-[slot=bubble-content]:bg-primary-container *:data-[slot=bubble-content]:text-on-primary-container',
        surface:
          '*:data-[slot=bubble-content]:bg-surface-container-high *:data-[slot=bubble-content]:text-on-surface',
        outlined:
          '*:data-[slot=bubble-content]:text-on-surface *:data-[slot=bubble-content]:inset-ring *:data-[slot=bubble-content]:inset-ring-outline-variant',
        text: '*:data-[slot=bubble-content]:text-on-surface *:data-[slot=bubble-content]:not-[button,a]:rounded-none *:data-[slot=bubble-content]:not-[button,a]:p-0',
        error:
          '*:data-[slot=bubble-content]:bg-error-container *:data-[slot=bubble-content]:text-on-error-container',
      },
    },
    defaultVariants: {
      variant: 'filled',
    },
  });

  export type BubbleVariant = VariantProps<typeof bubbleVariants>['variant'];
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'filled',
    align = 'start',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: BubbleVariant;
    align?: 'start' | 'end';
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="bubble"
  data-variant={variant}
  data-align={align}
  class={cn(bubbleVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>
