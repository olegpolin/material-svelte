<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import type { ComponentProps } from 'svelte';
  import { cn, type WithoutChild, type WithoutChildrenOrChild } from '#lib/utils.js';
  import { getFabMenuCtx } from './fab-menu.svelte';

  let {
    ref = $bindable(null),
    class: className,
    portalProps,
    children,
    ...restProps
  }: Omit<WithoutChild<DropdownMenuPrimitive.ContentProps>, 'align' | 'forceMount'> & {
    portalProps?: WithoutChildrenOrChild<ComponentProps<typeof DropdownMenuPrimitive.Portal>>;
  } = $props();

  const ctx = $derived(getFabMenuCtx()());
</script>

<DropdownMenuPrimitive.Portal {...portalProps}>
  <!-- The padding gives the springing items and their focus rings room inside the scroll area. -->
  <DropdownMenuPrimitive.Content
    bind:ref
    data-slot="fab-menu-content"
    side="top"
    align={ctx.align}
    alignOffset={ctx.align === 'center' ? 0 : -8}
    preventScroll={false}
    {...restProps}
    forceMount
  >
    {#snippet child({ props, wrapperProps, open })}
      {#if open}
        <div {...wrapperProps}>
          <div
            {...props}
            class={cn(
              'z-50 flex max-h-(--bits-dropdown-menu-content-available-height) flex-col gap-1 overflow-y-auto p-2 outline-none',
              { start: 'items-start pe-6', center: 'items-center px-6', end: 'items-end ps-6' }[
                ctx.align
              ],
              className,
            )}
          >
            {@render children?.()}
          </div>
        </div>
      {/if}
    {/snippet}
  </DropdownMenuPrimitive.Content>
</DropdownMenuPrimitive.Portal>
