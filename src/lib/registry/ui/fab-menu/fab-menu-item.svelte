<script lang="ts" module>
  import { tv } from 'tailwind-variants';

  export const fabMenuItemVariants = tv({
    base: "state-layer flex h-14 shrink-0 cursor-pointer overflow-hidden rounded-2xl type-title-md whitespace-nowrap focus-ring outline-none select-none data-disabled:pointer-events-none data-disabled:bg-on-surface/10 data-disabled:text-on-surface/38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
    variants: {
      variant: {
        primary: 'bg-primary-container text-on-primary-container',
        secondary: 'bg-secondary-container text-on-secondary-container',
        tertiary: 'bg-tertiary-container text-on-tertiary-container',
      },
      align: {
        start: 'justify-start',
        center: 'justify-center',
        end: 'justify-end',
      },
    },
  });

  /** The fast spatial spring: damping ratio 0.6 and stiffness 800, over 359 ms. */
  const springFast = (t: number) =>
    1 - Math.exp(-6.09 * t) * (Math.cos(8.12 * t) + 0.75 * Math.sin(8.12 * t));

  /** Items grow out of the aligned side, bottom to top, and leave from top to bottom. */
  function grow(node: HTMLElement, { align }: { align: FabMenuAlign }) {
    const items = [...node.parentElement!.children];
    const index = items.indexOf(node);
    const width = (node.firstElementChild as HTMLElement).offsetWidth;

    return ({ direction }: { direction?: 'in' | 'out' | 'both' } = {}) => {
      const isIntro = direction === 'in';
      return {
        delay: prefersReducedMotion.current ? 0 : 20 * (isIntro ? items.length - 1 - index : index),
        duration: prefersReducedMotion.current ? 0 : 359,
        easing: springFast,
        css: (t: number) => {
          // The margins make up for the width, so that the menu itself does not resize.
          const space = width * (1 - Math.max(t, 0));
          const start = { start: 0, center: 0.5, end: 1 }[align] * space;
          return `
            width: ${width - space}px;
            margin-inline: ${start}px ${space - start}px;
            opacity: ${isIntro ? 2.5 * t : 1 - 2.5 * (1 - t)}
          `;
        },
      };
    };
  }
</script>

<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';
  import { prefersReducedMotion } from 'svelte/motion';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChild } from '#lib/utils.js';
  import { getFabMenuCtx, type FabMenuAlign } from './fab-menu.svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithoutChild<DropdownMenuPrimitive.ItemProps> = $props();

  const ctx = $derived(getFabMenuCtx()());
</script>

<DropdownMenuPrimitive.Item
  bind:ref
  data-slot="fab-menu-item"
  class={cn(fabMenuItemVariants({ variant: ctx.variant, align: ctx.align }), className)}
  {@attach ripple}
  {...restProps}
>
  {#snippet child({ props })}
    <div {...props} transition:grow|global={{ align: ctx.align }}>
      <span class="flex shrink-0 items-center gap-2 px-6">{@render children?.()}</span>
    </div>
  {/snippet}
</DropdownMenuPrimitive.Item>
