<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const buttonGroupVariants = tv({
    base: "group/button-group flex w-fit items-stretch *:focus-visible:relative *:focus-visible:z-10 [&>[data-slot=select-trigger]:not([class*='w-'])]:w-fit [&>input]:flex-1",
    variants: {
      variant: {
        // The duration and easing lists repeat: shape, shadow and width spring, the colors do not.
        standard:
          'gap-2 *:transition-[border-radius,background-color,box-shadow,color,width] *:duration-[359ms,231ms] *:ease-[var(--ease-spring-fast),var(--ease-effects)] has-[>[data-size$=sm]]:gap-3 has-[>[data-size$=xs]]:gap-4.5 motion-reduce:*:duration-[0s,231ms]',
        connected: 'gap-0.5 *:[--corner-pressed:var(--corner-rest)] *:data-size:min-w-12',
      },
      orientation: {
        horizontal: '',
        vertical: 'flex-col',
      },
    },
    compoundVariants: [
      {
        variant: 'connected',
        orientation: 'horizontal',
        class:
          '[&>:has(~[data-slot])]:rounded-e-[var(--corner-inner,8px)] [&>:has(~[data-slot])]:active:rounded-e-[calc(var(--corner-inner,8px)-4px)] [&>[data-slot]~[data-slot]]:rounded-s-[var(--corner-inner,8px)] [&>[data-slot]~[data-slot]]:active:rounded-s-[calc(var(--corner-inner,8px)-4px)]',
      },
      {
        variant: 'connected',
        orientation: 'vertical',
        class:
          '[&>:has(~[data-slot])]:rounded-b-[var(--corner-inner,8px)] [&>:has(~[data-slot])]:active:rounded-b-[calc(var(--corner-inner,8px)-4px)] [&>[data-slot]~[data-slot]]:rounded-t-[var(--corner-inner,8px)] [&>[data-slot]~[data-slot]]:active:rounded-t-[calc(var(--corner-inner,8px)-4px)]',
      },
    ],
    defaultVariants: {
      variant: 'standard',
      orientation: 'horizontal',
    },
  });

  export type ButtonGroupVariant = VariantProps<typeof buttonGroupVariants>['variant'];
  export type ButtonGroupOrientation = VariantProps<typeof buttonGroupVariants>['orientation'];
</script>

<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import type { HTMLAttributes } from 'svelte/elements';
  import { pressWidth } from './press-width.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    variant = 'standard',
    orientation = 'horizontal',
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: ButtonGroupVariant;
    orientation?: ButtonGroupOrientation;
  } = $props();
</script>

<div
  bind:this={ref}
  role="group"
  data-slot="button-group"
  data-orientation={orientation}
  class={cn(buttonGroupVariants({ variant, orientation }), className)}
  {@attach variant === 'standard' && orientation === 'horizontal' && pressWidth}
  {...restProps}
>
  {@render children?.()}
</div>
