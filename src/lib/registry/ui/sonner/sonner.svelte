<script lang="ts">
  import checkCircleSvg from '@material-symbols/svg-600/rounded/check_circle.svg?raw';
  import closeSvg from '@material-symbols/svg-600/rounded/close.svg?raw';
  import errorSvg from '@material-symbols/svg-600/rounded/error.svg?raw';
  import infoSvg from '@material-symbols/svg-600/rounded/info.svg?raw';
  import warningSvg from '@material-symbols/svg-600/rounded/warning.svg?raw';
  import { mode } from 'mode-watcher';
  import { Toaster as Sonner, type ToasterProps as SonnerProps } from 'svelte-sonner';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Spinner } from '#lib/components/ui/spinner/index.js';
  import { cn } from '#lib/utils.js';

  let {
    class: className,
    position = 'bottom-center',
    offset = 12,
    mobileOffset = 8,
    visibleToasts = 1,
    toastOptions,
    ...restProps
  }: SonnerProps = $props();

  // The styles of Sonner are not in a layer, so some of them can only be changed with `!`.
  const classes = {
    toast:
      'inset-x-0! mx-auto flex min-h-12 w-fit! max-w-full min-w-[min(100%,21.5rem)] scale-100 items-center rounded-xs bg-inverse-surface px-4 type-body-md text-inverse-on-surface shadow-md transition-[transform,scale,opacity,height]! spring-fast! focus-ring not-data-[mounted=true]:scale-80 not-data-[mounted=true]:[--y:translateY(0)]! has-[button]:pe-2 data-[removed=true]:scale-80 data-[removed=true]:effects-fast! data-[removed=true]:data-[front=true]:[--y:translateY(0)]! data-[swiping=true]:transition-none! data-[x-position=left]:ms-0 data-[x-position=right]:me-0 max-[600px]:w-full!',
    content: 'flex-1 py-3.5 pe-2',
    icon: 'relative me-3 size-6 shrink-0',
    actionButton: buttonVariants({
      variant: 'text',
      class: 'px-3 text-inverse-primary focus-visible:outline-inverse-primary',
    }),
    cancelButton: buttonVariants({
      variant: 'text',
      class: 'px-3 text-inverse-on-surface focus-visible:outline-inverse-primary',
    }),
    closeButton: buttonVariants({
      variant: 'text',
      size: 'icon-sm',
      class: 'order-last -me-1 text-inverse-on-surface focus-visible:outline-inverse-primary',
    }),
  };
</script>

<Sonner
  theme={mode.current}
  class={cn(
    'toaster group w-[calc(100%-2*var(--offset-left))]! max-w-150! [font-family:inherit]! max-[600px]:w-[calc(100%-2*var(--mobile-offset-left))]!',
    className,
  )}
  {position}
  {offset}
  {mobileOffset}
  {visibleToasts}
  toastOptions={{
    unstyled: true,
    ...toastOptions,
    classes: { ...classes, ...toastOptions?.classes },
  }}
  {...restProps}
>
  {#snippet loadingIcon()}
    <Spinner />
  {/snippet}
  {#snippet successIcon()}
    <Icon icon={checkCircleSvg} />
  {/snippet}
  {#snippet errorIcon()}
    <Icon icon={errorSvg} />
  {/snippet}
  {#snippet infoIcon()}
    <Icon icon={infoSvg} />
  {/snippet}
  {#snippet warningIcon()}
    <Icon icon={warningSvg} />
  {/snippet}
  {#snippet closeIcon()}
    <Icon icon={closeSvg} />
  {/snippet}
</Sonner>
