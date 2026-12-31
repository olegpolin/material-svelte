<script lang="ts">
  import arrowDownwardIcon from '@material-symbols/svg-600/rounded/arrow_downward.svg?raw';
  import { MessageScroller as MessageScrollerPrimitive } from '@shadcn-svelte/primitives/message-scroller';
  import { Button } from '#lib/components/ui/button/index.js';
  import type { ButtonSize, ButtonVariant } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    direction = 'end',
    class: className,
    children,
    child: childProp,
    variant = 'tonal',
    size = 'icon-sm',
    ...restProps
  }: MessageScrollerPrimitive.ButtonProps & {
    variant?: ButtonVariant;
    size?: ButtonSize;
  } = $props();
</script>

<MessageScrollerPrimitive.Button
  bind:ref
  data-slot="message-scroller-button"
  data-direction={direction}
  data-variant={variant}
  data-size={size}
  {direction}
  class={cn(
    'absolute inset-s-1/2 -translate-x-1/2 shadow-sm transition-[translate,scale,opacity,border-radius] spring-fast! data-[active=false]:pointer-events-none data-[active=false]:scale-75 data-[active=false]:opacity-0 data-[direction=end]:bottom-4 data-[direction=end]:data-[active=false]:translate-y-full data-[direction=start]:top-4 data-[direction=start]:data-[active=false]:-translate-y-full rtl:translate-x-1/2 data-[direction=start]:[&_svg]:rotate-180',
    className,
  )}
  {...restProps}
>
  {#snippet child(state)}
    {#if childProp}
      {@render childProp(state)}
    {:else}
      <Button {variant} {size} {...state.props}>
        {#if children}
          {@render children()}
        {:else}
          <Icon icon={arrowDownwardIcon} />
          <span class="sr-only">
            {direction === 'end' ? 'Scroll to end' : 'Scroll to start'}
          </span>
        {/if}
      </Button>
    {/if}
  {/snippet}
</MessageScrollerPrimitive.Button>
