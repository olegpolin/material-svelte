<script lang="ts">
  import { Select as SelectPrimitive } from 'bits-ui';
  import type { ComponentProps } from 'svelte';
  import { menuVariants, type MenuVariant } from '#lib/components/ui/dropdown-menu/menu.js';
  import { cn, type WithoutChild, type WithoutChildrenOrChild } from '#lib/utils.js';
  import SelectPortal from './select-portal.svelte';
  import SelectScrollDownButton from './select-scroll-down-button.svelte';
  import SelectScrollUpButton from './select-scroll-up-button.svelte';

  let {
    ref = $bindable(null),
    class: className,
    sideOffset = 4,
    variant = 'standard',
    portalProps,
    children,
    preventScroll = true,
    ...restProps
  }: WithoutChild<SelectPrimitive.ContentProps> & {
    variant?: MenuVariant;
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof SelectPortal>>;
  } = $props();

  const scrollButtonClass = $derived(
    variant === 'vibrant' ? 'bg-tertiary-container text-on-tertiary-container' : undefined,
  );
</script>

<SelectPortal {...portalProps}>
  <SelectPrimitive.Content
    bind:ref
    {sideOffset}
    {preventScroll}
    collisionPadding={8}
    data-slot="select-content"
    class={cn(
      'relative z-50 max-h-(--bits-select-content-available-height) min-w-(--bits-select-anchor-width) origin-(--bits-select-content-transform-origin) rounded-lg shadow-sm spring-fast motion-reduce:animate-none! data-open:animate-in data-open:fade-in-0 data-open:zoom-in-80 data-closed:animate-out data-closed:effects-fast data-closed:fade-out-0 data-closed:zoom-out-80',
      className,
    )}
    onanimationstart={() =>
      // The opening animation scales the list, which makes the initial scroll position too short.
      ref?.querySelector('[data-highlighted]')?.scrollIntoView({ block: 'nearest' })
    }
    {...restProps}
  >
    <SelectScrollUpButton class={scrollButtonClass} />
    <SelectPrimitive.Viewport
      class={cn(
        menuVariants({ variant }),
        'max-w-none scroll-py-7 shadow-none not-first:rounded-t-none not-last:rounded-b-none',
      )}
    >
      {@render children?.()}
    </SelectPrimitive.Viewport>
    <SelectScrollDownButton class={scrollButtonClass} />
  </SelectPrimitive.Content>
</SelectPortal>
