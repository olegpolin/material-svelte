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
  data-slot="navigation-rail-item"
  data-active={isActive}
  aria-current={isActive ? 'page' : undefined}
  type={href ? undefined : 'button'}
  {href}
  class={cn(
    'group/item flex h-16 shrink-0 cursor-pointer px-5 pt-1.5 text-on-surface-variant transition-[height,padding] spring outline-none select-none group-data-[expanded=true]/navigation-rail:h-14 group-data-[expanded=true]/navigation-rail:pt-0 disabled:cursor-default disabled:text-on-surface/38 data-active:text-on-secondary-container',
    className,
  )}
  {...restProps}
>
  <!-- The active indicator. It holds the label too, so that the whole item reacts to a press. -->
  <span
    class="state-layer isolate flex h-8 max-w-full min-w-0 items-center rounded-[28px] px-4 transition-[height] spring group-hover/item:[--state-opacity:8%] group-focus-visible/item:outline-3 group-focus-visible/item:outline-offset-2 group-focus-visible/item:outline-secondary group-focus-visible/item:[--state-opacity:10%] group-active/item:[--state-opacity:10%] group-disabled/item:[--state-opacity:0%] group-data-[expanded=true]/navigation-rail:h-14 before:text-on-secondary-container after:absolute after:inset-0 after:-z-10 after:bg-secondary-container after:opacity-0 after:transition-[clip-path,opacity] after:spring after:[clip-path:inset(0_50%_round_28px)] group-data-active/item:after:opacity-100 group-data-active/item:after:[clip-path:inset(0_round_28px)]"
    {@attach ripple}
  >
    <span class="relative">
      <Icon icon={isActive ? activeIcon : icon} />
      {#if badge}
        <Badge
          class={cn(
            'absolute transition-opacity effects group-data-[expanded=true]/navigation-rail:opacity-0',
            badge === true ? 'start-4.5 top-0' : 'start-3 bottom-2.5',
          )}
        >
          {badge === true ? '' : badge}
        </Badge>
      {/if}
    </span>
    <span
      class="grid min-w-0 grid-cols-[0fr] opacity-0 transition-[grid-template-columns,opacity] spring group-data-[expanded=true]/navigation-rail:grid-cols-[1fr] group-data-[expanded=true]/navigation-rail:opacity-100"
    >
      <span class="flex min-w-0 items-center gap-2 overflow-hidden type-label-lg whitespace-nowrap">
        <span class="truncate ps-2">{@render children?.()}</span>
        {#if badge}
          <Badge aria-hidden="true">{badge === true ? '' : badge}</Badge>
        {/if}
      </span>
    </span>
    <span
      aria-hidden="true"
      class="absolute top-full left-1/2 mt-1 max-w-24 -translate-x-1/2 truncate px-1 type-label-md transition-opacity effects-fast group-data-[expanded=true]/navigation-rail:opacity-0 group-data-active/item:text-secondary"
    >
      {@render children?.()}
    </span>
  </span>
</svelte:element>
