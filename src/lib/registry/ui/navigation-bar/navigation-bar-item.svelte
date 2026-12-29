<script lang="ts">
  import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
  import { Badge } from '#lib/components/ui/badge/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    icon,
    activeIcon = icon,
    isActive = false,
    badge,
    href,
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLButtonAttributes & HTMLAnchorAttributes> & {
    /** Source of an SVG file, imported with `?raw`. */
    icon: string;
    /** Icon of the active item, usually the filled version. */
    activeIcon?: string;
    isActive?: boolean;
    /** Number or short text on the icon. Use `true` for a dot. */
    badge?: string | number | boolean;
  } = $props();
</script>

<svelte:element
  this={href ? 'a' : 'button'}
  bind:this={ref}
  data-slot="navigation-bar-item"
  data-active={isActive}
  aria-current={isActive ? 'page' : undefined}
  type={href ? undefined : 'button'}
  {href}
  class={cn(
    'group/item flex min-w-0 flex-1 cursor-pointer justify-center pt-1.5 text-on-surface-variant outline-none select-none disabled:cursor-default disabled:text-on-surface/38 @min-[600px]:max-w-[17.5%] @min-[600px]:min-w-fit @min-[600px]:items-center @min-[600px]:pt-0 data-active:text-on-secondary-container',
    className,
  )}
  {...restProps}
>
  <!-- The active indicator. It holds the label too, so that the whole item reacts to a press. -->
  <span
    class="state-layer isolate flex h-8 w-14 items-center justify-center gap-1 rounded-full outline-offset-2 transition-colors effects group-hover/item:[--state-opacity:8%] group-focus-visible/item:outline-3 group-focus-visible/item:outline-secondary group-focus-visible/item:[--state-opacity:10%] group-active/item:[--state-opacity:10%] group-disabled/item:[--state-opacity:0%] after:absolute after:inset-0 after:-z-10 after:bg-secondary-container after:opacity-0 after:transition-[clip-path,opacity] after:spring after:[clip-path:inset(0_50%_round_20px)] group-data-active/item:after:opacity-100 group-data-active/item:after:[clip-path:inset(0_round_20px)] @min-[600px]:h-10 @min-[600px]:w-auto @min-[600px]:px-4"
    {@attach ripple}
  >
    <span class="relative">
      <Icon icon={isActive ? activeIcon : icon} />
      {#if badge}
        <Badge class={cn('absolute', badge === true ? 'start-4.5 top-0' : 'start-3 bottom-2.5')}>
          {badge === true ? '' : badge}
        </Badge>
      {/if}
    </span>
    <span
      class="absolute top-full mt-1 type-label-md whitespace-nowrap group-data-active/item:text-secondary @min-[600px]:static @min-[600px]:mt-0 @min-[600px]:group-data-active/item:text-on-secondary-container"
    >
      {@render children?.()}
    </span>
  </span>
</svelte:element>
