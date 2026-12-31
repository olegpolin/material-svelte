<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import {
    type CarouselAPI,
    type CarouselProps,
    type EmblaContext,
    setEmblaContext,
  } from './context.js';
  import { keylines } from './keylines.js';

  let {
    ref = $bindable(null),
    opts = {},
    plugins = [],
    setApi = () => {},
    orientation = 'horizontal',
    layout = 'uncontained',
    itemWidth,
    class: className,
    children,
    ...restProps
  }: WithElementRef<CarouselProps> = $props();

  // svelte-ignore state_referenced_locally
  let carouselState = $state<EmblaContext>({
    api: undefined,
    scrollPrev,
    scrollNext,
    orientation,
    canScrollNext: false,
    canScrollPrev: false,
    handleKeyDown,
    options: {
      align: 'start',
      breakpoints: { '(prefers-reduced-motion: reduce)': { duration: 0 } },
      // The closest match to the snap spring of Compose.
      ...(layout !== 'uncontained' && { duration: 14, skipSnaps: layout === 'multi-browse' }),
      ...opts,
    },
    plugins,
    onInit,
    scrollSnaps: [],
    selectedIndex: 0,
    scrollTo,
  });

  setEmblaContext(carouselState);

  function scrollPrev() {
    carouselState.api?.scrollPrev();
  }

  function scrollNext() {
    carouselState.api?.scrollNext();
  }

  function scrollTo(index: number, jump?: boolean) {
    carouselState.api?.scrollTo(index, jump);
  }

  function onSelect() {
    if (!carouselState.api) return;
    carouselState.selectedIndex = carouselState.api.selectedScrollSnap();
    carouselState.canScrollNext = carouselState.api.canScrollNext();
    carouselState.canScrollPrev = carouselState.api.canScrollPrev();
    carouselState.scrollSnaps = carouselState.api.scrollSnapList();
  }

  function getDirection() {
    return getComputedStyle(carouselState.api!.rootNode()).direction as 'ltr' | 'rtl';
  }

  function handleKeyDown(e: KeyboardEvent) {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    e.preventDefault();
    if ((e.key === 'ArrowLeft') === (getDirection() === 'ltr')) scrollPrev();
    else scrollNext();
  }

  function onInit(event: CustomEvent<CarouselAPI>) {
    carouselState.api = event.detail;
    if (getDirection() === 'rtl') carouselState.api.reInit({ direction: 'rtl' });
    setApi(carouselState.api);
    carouselState.api.on('select', onSelect).on('reInit', onSelect);
    onSelect();
  }

  $effect(() => {
    if (carouselState.api && layout !== 'uncontained') {
      return keylines(carouselState.api, layout, itemWidth);
    }
  });

  $effect(() => {
    return () => {
      carouselState.api?.off('select', onSelect).off('reInit', onSelect);
    };
  });
</script>

<div
  bind:this={ref}
  data-slot="carousel"
  data-layout={layout}
  class={cn('relative', className)}
  role="region"
  aria-roledescription="carousel"
  style:--carousel-item={itemWidth || layout === 'multi-browse' ? `${itemWidth ?? 186}px` : '100%'}
  {...restProps}
>
  {@render children?.()}
</div>
