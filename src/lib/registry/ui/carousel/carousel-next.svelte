<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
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

  const emblaCtx = getEmblaContext('<Carousel.Next/>');
</script>

<Button
  data-slot="carousel-next"
  {variant}
  {size}
  aria-disabled={!emblaCtx.canScrollNext}
  disabled={!emblaCtx.canScrollNext}
  class={cn(
    'absolute touch-manipulation',
    emblaCtx.orientation === 'horizontal'
      ? 'inset-y-0 -end-12 my-auto'
      : 'start-1/2 -bottom-12 -translate-x-1/2',
    className,
  )}
  onclick={emblaCtx.scrollNext}
  onkeydown={emblaCtx.handleKeyDown}
  bind:ref
  {...restProps}
>
  <Icon
    icon={chevronRightIcon}
    class={emblaCtx.orientation === 'horizontal' ? 'rtl:rotate-180' : 'rotate-90'}
  />
  <span class="sr-only">Next slide</span>
</Button>
