<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const loadingIndicatorVariants = tv({
    base: 'grid size-12 shrink-0 place-items-center',
    variants: {
      variant: {
        default: 'text-primary',
        contained: 'rounded-full bg-primary-container text-on-primary-container',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  });

  export type LoadingIndicatorVariant = VariantProps<typeof loadingIndicatorVariants>['variant'];
</script>

<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import type { HTMLAttributes } from 'svelte/elements';
  import {
    circle,
    cookie4Sided,
    cookie9Sided,
    oval,
    pentagon,
    pill,
    softBurst,
    sunny,
  } from '#lib/registry/lib/shapes.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value,
    variant = 'default',
    class: className,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    /** Progress from 0 to 1. Leave it out when the progress is unknown. */
    value?: number;
    variant?: LoadingIndicatorVariant;
  } = $props();

  const shapes = [softBurst, cookie9Sided, pentagon, pill, sunny, cookie4Sided, oval, softBurst];

  // A spring that settles within the 650ms that each shape is shown for.
  const easing =
    'linear(0, 0.087, 0.283, 0.51, 0.719, 0.884, 0.998, 1.064, 1.092, 1.093, 1.079, 1.058, 1.037, 1.019, 1.005, 0.997, 0.992, 0.991, 0.992, 0.993, 1)';

  const spin: Attachment = (node) => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const options = { iterations: Infinity };
    const animations = [
      node.animate({ clipPath: shapes, easing }, { ...options, duration: 7 * 650 }),
      node.animate(
        { rotate: ['0deg', '90deg', '180deg', '270deg', '360deg'], easing },
        { ...options, duration: 4 * 650 },
      ),
      node.animate(
        { transform: ['rotate(0deg)', 'rotate(360deg)'] },
        { ...options, duration: 4666 },
      ),
    ];
    return () => animations.forEach((animation) => animation.cancel());
  };

  const progress: Attachment = (node) => {
    const animation = node.animate(
      { clipPath: [circle, softBurst], rotate: ['0deg', '-180deg'] },
      { duration: 1, fill: 'both' },
    );
    animation.pause();
    $effect(() => {
      animation.currentTime = Math.min(Math.max(value ?? 0, 0), 1);
    });
    return () => animation.cancel();
  };
</script>

<div
  bind:this={ref}
  data-slot="loading-indicator"
  role="progressbar"
  aria-label="Loading"
  aria-valuemin={0}
  aria-valuemax={1}
  aria-valuenow={value}
  class={cn(loadingIndicatorVariants({ variant }), className)}
  {...restProps}
>
  <!-- The sizes keep the widest shape of each animation at 38px while it turns. -->
  <div
    class={[
      'bg-current',
      value === undefined ? 'size-[66%] motion-reduce:animate-pulse' : 'size-[79%]',
    ]}
    style:clip-path={softBurst}
    {@attach value === undefined ? spin : progress}
  ></div>
</div>
