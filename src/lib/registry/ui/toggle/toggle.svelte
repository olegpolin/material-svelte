<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';
  import { buttonVariants, type ButtonWidth } from '#lib/components/ui/button/index.js';

  export const toggleVariants = tv({
    extend: buttonVariants,
    // The duration and easing lists repeat: shape, shadow and width spring, the colors do not.
    base: 'group/toggle transition-[border-radius,background-color,box-shadow,color,width] duration-[359ms,231ms] ease-[var(--ease-spring-fast),var(--ease-effects)] not-disabled:data-[state=on]:active:[--corner:var(--corner-pressed)] motion-reduce:duration-[0s,231ms]',
    variants: {
      variant: {
        filled:
          'bg-surface-container text-on-surface-variant enabled:data-[state=on]:bg-primary enabled:data-[state=on]:text-on-primary',
        tonal: 'enabled:data-[state=on]:bg-secondary enabled:data-[state=on]:text-on-secondary',
        elevated: 'enabled:data-[state=on]:bg-primary enabled:data-[state=on]:text-on-primary',
        outlined:
          'data-[state=on]:inset-ring-0 enabled:data-[state=on]:bg-inverse-surface enabled:data-[state=on]:text-inverse-on-surface disabled:data-[state=on]:bg-on-surface/10',
        text: 'text-on-surface-variant enabled:data-[state=on]:text-primary',
      },
      shape: {
        round: 'data-[state=on]:[--corner:var(--corner-square)]',
        square: 'data-[state=on]:[--corner:var(--corner-full)]',
      },
    },
  });

  export type ToggleVariant = Exclude<VariantProps<typeof toggleVariants>['variant'], 'error'>;
  export type ToggleSize = VariantProps<typeof toggleVariants>['size'];
  export type ToggleShape = VariantProps<typeof toggleVariants>['shape'];
  export type ToggleVariants = {
    variant?: ToggleVariant;
    size?: ToggleSize;
    shape?: ToggleShape;
    /** Width of an icon toggle. */
    width?: ButtonWidth;
  };
</script>

<script lang="ts">
  import { Toggle as TogglePrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    pressed = $bindable(false),
    class: className,
    variant = 'filled',
    size = 'sm',
    shape = 'round',
    width,
    ...restProps
  }: TogglePrimitive.RootProps & ToggleVariants = $props();
</script>

<TogglePrimitive.Root
  bind:ref
  bind:pressed
  data-slot="toggle"
  data-size={size}
  data-width={width}
  class={cn(toggleVariants({ variant, size, shape }), className)}
  {@attach ripple}
  {...restProps}
/>
