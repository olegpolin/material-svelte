<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const dialogVariants = tv({
    base: 'group/dialog-content fixed top-1/2 left-1/2 z-50 flex max-h-[calc(100dvh-6rem)] w-[calc(100%-3rem)] max-w-140 min-w-70 -translate-x-1/2 -translate-y-1/2 flex-col gap-6 overflow-y-auto rounded-2xl bg-surface-container-high p-6 text-on-surface shadow-md spring outline-none motion-reduce:animate-none! data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:effects-fast data-closed:fade-out-0',
    variants: {
      variant: {
        basic: 'data-open:zoom-in-90 data-closed:zoom-out-95',
        'full-screen':
          'max-sm:inset-0 max-sm:h-dvh max-sm:max-h-none max-sm:w-full max-sm:max-w-none max-sm:translate-none max-sm:rounded-none max-sm:bg-surface max-sm:shadow-none max-sm:**:data-[slot=dialog-header]:-mx-6 max-sm:**:data-[slot=dialog-header]:-mt-6 max-sm:**:data-[slot=dialog-header]:gap-1 max-sm:**:data-[slot=dialog-header]:px-14 max-sm:**:data-[slot=dialog-header]:py-3.5 max-sm:**:data-[slot=dialog-title]:type-title-lg max-sm:data-open:slide-in-from-bottom-12 sm:data-open:zoom-in-90 max-sm:data-closed:slide-out-to-bottom-12 sm:data-closed:zoom-out-95',
      },
    },
    defaultVariants: {
      variant: 'basic',
    },
  });

  export type DialogVariant = VariantProps<typeof dialogVariants>['variant'];
</script>

<script lang="ts">
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import { Dialog as DialogPrimitive } from 'bits-ui';
  import type { ComponentProps, Snippet } from 'svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import DialogOverlay from './dialog-overlay.svelte';
  import DialogPortal from './dialog-portal.svelte';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'basic',
    portalProps,
    children,
    showCloseButton = variant === 'full-screen',
    ...restProps
  }: WithoutChildrenOrChild<DialogPrimitive.ContentProps> & {
    /** A full-screen dialog fills small screens and is a basic dialog on larger ones. */
    variant?: DialogVariant;
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DialogPortal>>;
    children: Snippet;
    showCloseButton?: boolean;
  } = $props();
</script>

<DialogPortal {...portalProps}>
  <DialogOverlay />
  <DialogPrimitive.Content
    bind:ref
    data-slot="dialog-content"
    data-variant={variant}
    class={cn(dialogVariants({ variant }), className)}
    {...restProps}
  >
    {@render children?.()}
    {#if showCloseButton}
      <DialogPrimitive.Close data-slot="dialog-close">
        {#snippet child({ props })}
          <Button
            variant="text"
            size="icon-sm"
            class={cn(
              'absolute end-4 top-5',
              variant === 'full-screen' && 'max-sm:start-2 max-sm:end-auto max-sm:top-2',
            )}
            {...props}
          >
            <Icon icon={closeIcon} />
            <span class="sr-only">Close</span>
          </Button>
        {/snippet}
      </DialogPrimitive.Close>
    {/if}
  </DialogPrimitive.Content>
</DialogPortal>
