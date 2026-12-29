<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import { getEmblaContext } from './context.js';
  import type { HTMLAttributes } from 'svelte/elements';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> = $props();

  const emblaCtx = getEmblaContext('<Carousel.Item/>');
</script>

<div
  bind:this={ref}
  data-slot="carousel-item"
  role="group"
  aria-roledescription="slide"
  class={cn(
    'relative min-w-0 shrink-0 grow-0 basis-(--carousel-item) overflow-hidden rounded-2xl last:me-(--carousel-end)',
    emblaCtx.options?.loop && (emblaCtx.orientation === 'horizontal' ? 'last:me-2' : 'last:mb-2'),
    className,
  )}
  data-embla-slide=""
  {...restProps}
>
  {@render children?.()}
</div>
