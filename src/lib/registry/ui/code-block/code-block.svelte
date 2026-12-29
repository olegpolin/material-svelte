<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const codeBlockVariants = tv({
    base: 'group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-lg has-[>[data-slot=code-block-content]:focus-visible]:outline-3 has-[>[data-slot=code-block-content]:focus-visible]:outline-offset-2 has-[>[data-slot=code-block-content]:focus-visible]:outline-secondary data-[size=sm]:rounded-md',
    variants: {
      variant: {
        filled: 'bg-surface-container text-on-surface',
        error: 'bg-error-container text-on-error-container',
      },
    },
    defaultVariants: {
      variant: 'filled',
    },
  });

  export type CodeBlockVariant = VariantProps<typeof codeBlockVariants>['variant'];
  export type CodeBlockSize = 'md' | 'sm';
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'filled',
    size = 'md',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: CodeBlockVariant;
    size?: CodeBlockSize;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="code-block"
  data-variant={variant}
  data-size={size}
  class={cn(codeBlockVariants({ variant }), className)}
  {...restProps}
>
  {@render children?.()}
</div>
