<script lang="ts">
  import chevronLeftIcon from '@material-symbols/svg-600/rounded/chevron_left.svg?raw';
  import type { WithoutChildren } from 'bits-ui';
  import { Button, type ButtonProps } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn } from '#lib/utils.js';
  import { getEmblaContext } from './context.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'outlined',
    size = 'icon-sm',
    ...restProps
  }: WithoutChildren<ButtonProps> = $props();

  const emblaCtx = getEmblaContext('<Carousel.Previous/>');
</script>

<Button
  data-slot="carousel-previous"
  {variant}
  {size}
  aria-disabled={!emblaCtx.canScrollPrev}
  disabled={!emblaCtx.canScrollPrev}
  class={cn(
    'absolute touch-manipulation',
    emblaCtx.orientation === 'horizontal'
      ? 'inset-y-0 -start-12 my-auto'
      : 'start-1/2 -top-12 -translate-x-1/2',
    className,
  )}
  onclick={emblaCtx.scrollPrev}
  onkeydown={emblaCtx.handleKeyDown}
  {...restProps}
  bind:ref
>
  <Icon
    icon={chevronLeftIcon}
    class={emblaCtx.orientation === 'horizontal' ? 'rtl:rotate-180' : 'rotate-90'}
  />
  <span class="sr-only">Previous slide</span>
</Button>
