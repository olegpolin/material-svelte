<script lang="ts" module>
  import { tv, type VariantProps } from 'tailwind-variants';

  export const sidebarMenuButtonVariants = tv({
    base: 'peer/menu-button group/menu-button state-layer flex w-full cursor-pointer items-center overflow-hidden rounded-full text-start type-label-lg whitespace-nowrap text-on-surface-variant focus-ring transition-[gap,background-color,color] spring outline-none group-has-data-[sidebar=menu-action]/menu-item:pe-12 disabled:pointer-events-none disabled:text-on-surface/38 aria-disabled:pointer-events-none aria-disabled:text-on-surface/38 data-active:bg-secondary-container data-active:text-on-secondary-container [&_svg]:shrink-0 [&>span:last-child]:truncate',
    variants: {
      variant: {
        text: '',
        outlined: 'inset-ring inset-ring-outline-variant data-active:inset-ring-0',
      },
      // Collapsed to icons, the wider gap moves the label out of the button.
      size: {
        default:
          "h-14 gap-3 px-4 group-data-[collapsible=icon]:gap-4 [&_svg:not([class*='size-'])]:size-6",
        sm: "h-10 gap-3 px-4.5 group-data-[collapsible=icon]:gap-4.5 [&_svg:not([class*='size-'])]:size-5",
        lg: "h-16 gap-2 px-3 group-data-[collapsible=icon]:gap-3 [&_svg:not([class*='size-'])]:size-6",
      },
    },
    defaultVariants: {
      variant: 'text',
      size: 'default',
    },
  });

  export type SidebarMenuButtonVariant = VariantProps<typeof sidebarMenuButtonVariants>['variant'];
  export type SidebarMenuButtonSize = VariantProps<typeof sidebarMenuButtonVariants>['size'];
</script>

<script lang="ts">
  import { mergeProps } from 'bits-ui';
  import type { ComponentProps, Snippet } from 'svelte';
  import { createAttachmentKey } from 'svelte/attachments';
  import type { HTMLAttributes } from 'svelte/elements';
  import * as Tooltip from '#lib/components/ui/tooltip/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithElementRef, type WithoutChildrenOrChild } from '#lib/utils.js';
  import { useSidebar } from './context.svelte.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    child,
    variant = 'text',
    size = 'default',
    isActive = false,
    tooltipContent,
    tooltipContentProps,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLButtonElement>, HTMLButtonElement> & {
    isActive?: boolean;
    variant?: SidebarMenuButtonVariant;
    size?: SidebarMenuButtonSize;
    tooltipContent?: Snippet | string;
    tooltipContentProps?: WithoutChildrenOrChild<ComponentProps<typeof Tooltip.Content>>;
    child?: Snippet<[{ props: Record<string, unknown> }]>;
  } = $props();

  const sidebar = useSidebar();

  const rippleKey = createAttachmentKey();

  const buttonProps: Record<string, unknown> = $derived({
    class: cn(sidebarMenuButtonVariants({ variant, size }), className),
    'data-slot': 'sidebar-menu-button',
    'data-sidebar': 'menu-button',
    'data-size': size,
    'data-active': isActive,
    'aria-current': isActive ? 'page' : undefined,
    [rippleKey]: ripple,
    ...restProps,
  });
</script>

{#snippet Button(props: Record<string, unknown>)}
  {#if child}
    {@render child({ props })}
  {:else}
    <button bind:this={ref} {...props}>
      {@render children?.()}
    </button>
  {/if}
{/snippet}

{#if !tooltipContent}
  {@render Button(buttonProps)}
{:else}
  <Tooltip.Root>
    <Tooltip.Trigger>
      {#snippet child({ props })}
        {@render Button(mergeProps(buttonProps, props))}
      {/snippet}
    </Tooltip.Trigger>
    <Tooltip.Content
      side="right"
      align="center"
      hidden={sidebar.state !== 'collapsed' || sidebar.isMobile}
      {...tooltipContentProps}
    >
      {#if typeof tooltipContent === 'string'}
        {tooltipContent}
      {:else if tooltipContent}
        {@render tooltipContent()}
      {/if}
    </Tooltip.Content>
  </Tooltip.Root>
{/if}
