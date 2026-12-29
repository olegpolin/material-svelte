<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const bubbleReactionsVariants = tv({
    base: 'absolute z-10 flex min-h-6 w-fit shrink-0 items-center justify-center gap-1 rounded-full bg-surface-container-highest px-2 type-label-lg text-on-surface-variant ring-2 ring-surface has-[button]:p-0',
    variants: {
      side: {
        top: 'top-0 -translate-y-2/3',
        bottom: 'bottom-0 translate-y-2/3',
      },
      align: {
        start: 'start-3',
        end: 'end-3',
      },
    },
    defaultVariants: {
      side: 'bottom',
      align: 'end',
    },
  });

  export type BubbleReactionsSide = VariantProps<typeof bubbleReactionsVariants>['side'];
  export type BubbleReactionsAlign = VariantProps<typeof bubbleReactionsVariants>['align'];
</script>

<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    side = 'bottom',
    align = 'end',
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    side?: BubbleReactionsSide;
    align?: BubbleReactionsAlign;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="bubble-reactions"
  data-align={align}
  data-side={side}
  class={cn(bubbleReactionsVariants({ side, align }), className)}
  {...restProps}
>
  {@render children?.()}
</div>
