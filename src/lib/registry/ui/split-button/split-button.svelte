<script lang="ts" module>
  import { createContext } from 'svelte';
  import { tv } from 'tailwind-variants';
  import type { ButtonVariant } from '#lib/components/ui/button/index.js';

  // The parts read these properties.
  export const splitButtonVariants = tv({
    base: 'inline-flex gap-0.5',
    variants: {
      size: {
        xs: '[--inner-active:8px] [--inner:4px] [--menu-icon-offset:-1px]',
        sm: '[--inner-active:12px] [--inner:4px] [--menu-icon-offset:-1px]',
        md: '[--inner-active:12px] [--inner:4px] [--menu-icon-offset:-2px]',
        lg: '[--inner-active:20px] [--inner:8px] [--menu-icon-offset:-3px]',
        xl: '[--inner-active:20px] [--inner:12px] [--menu-icon-offset:-6px]',
      },
    },
    defaultVariants: {
      size: 'sm',
    },
  });

  export type SplitButtonVariant = Exclude<ButtonVariant, 'text' | 'error'>;
  export type SplitButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

  export const [getSplitButtonCtx, setSplitButtonCtx] =
    createContext<() => { variant: SplitButtonVariant; size: SplitButtonSize }>();
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'filled',
    size = 'sm',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: SplitButtonVariant;
    size?: SplitButtonSize;
  } = $props();

  setSplitButtonCtx(() => ({ variant, size }));
</script>

<div
  bind:this={ref}
  role="group"
  data-slot="split-button"
  class={cn(splitButtonVariants({ size }), className)}
  {...restProps}
>
  {@render children?.()}
</div>
