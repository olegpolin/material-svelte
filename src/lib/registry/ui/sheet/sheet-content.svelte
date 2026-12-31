<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  export const sheetVariants = tv({
    base: 'fixed z-50 flex flex-col bg-surface-container-low text-on-surface shadow-xs duration-500 ease-emphasized outline-none motion-reduce:animate-none! data-open:animate-in data-closed:animate-out data-closed:effects-fast',
    variants: {
      side: {
        top: 'inset-x-0 top-0 mx-auto max-h-[calc(100dvh-4.5rem)] w-full max-w-160 rounded-b-2xl data-open:slide-in-from-top data-closed:slide-out-to-top',
        right:
          'inset-y-0 end-0 w-[calc(100%-3.5rem)] max-w-100 rounded-s-lg data-open:slide-in-from-right rtl:data-open:slide-in-from-left data-closed:slide-out-to-right rtl:data-closed:slide-out-to-left',
        bottom:
          'inset-x-0 bottom-0 mx-auto max-h-[calc(100dvh-4.5rem)] w-full max-w-160 rounded-t-2xl data-open:slide-in-from-bottom data-closed:slide-out-to-bottom',
        left: 'inset-y-0 start-0 w-[calc(100%-3.5rem)] max-w-100 rounded-e-lg data-open:slide-in-from-left rtl:data-open:slide-in-from-right data-closed:slide-out-to-left rtl:data-closed:slide-out-to-right',
      },
    },
    defaultVariants: {
      side: 'right',
    },
  });

  export type Side = VariantProps<typeof sheetVariants>['side'];
</script>

<script lang="ts">
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import { Dialog as SheetPrimitive } from 'bits-ui';
  import type { ComponentProps, Snippet } from 'svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';
  import SheetOverlay from './sheet-overlay.svelte';
  import SheetPortal from './sheet-portal.svelte';

  let {
    ref = $bindable(null),
    class: className,
    side = 'right',
    showCloseButton = true,
    portalProps,
    children,
    ...restProps
  }: WithoutChildrenOrChild<SheetPrimitive.ContentProps> & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof SheetPortal>>;
    side?: Side;
    showCloseButton?: boolean;
    children: Snippet;
  } = $props();
</script>

<SheetPortal {...portalProps}>
  <SheetOverlay />
  <SheetPrimitive.Content
    bind:ref
    data-slot="sheet-content"
    data-side={side}
    class={cn(sheetVariants({ side }), className)}
    {...restProps}
  >
    {@render children?.()}
    {#if showCloseButton}
      <SheetPrimitive.Close data-slot="sheet-close">
        {#snippet child({ props })}
          <Button variant="text" class="absolute end-4 top-4" size="icon-sm" {...props}>
            <Icon icon={closeIcon} />
            <span class="sr-only">Close</span>
          </Button>
        {/snippet}
      </SheetPrimitive.Close>
    {/if}
  </SheetPrimitive.Content>
</SheetPortal>
