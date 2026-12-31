<script lang="ts">
  import { Tabs as TabsPrimitive } from 'bits-ui';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: TabsPrimitive.TriggerProps = $props();
</script>

<TabsPrimitive.Trigger
  bind:ref
  data-slot="tabs-trigger"
  class={cn(
    "group/tab state-layer inline-flex h-12 flex-1 cursor-pointer items-center justify-center px-4 type-title-sm whitespace-nowrap text-on-surface-variant focus-ring transition-colors effects outline-none select-none group-data-vertical/tabs-list:flex-none group-data-vertical/tabs-list:justify-start hover:text-on-surface focus-visible:text-on-surface focus-visible:-outline-offset-3 disabled:cursor-default disabled:text-on-surface/38 data-active:text-on-surface data-active:[anchor-name:--tab] group-data-[variant=primary]/tabs-list:data-active:text-primary [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-6",
    // Primary tabs stack the icon above the label, unless it is marked as inline.
    'group-data-[variant=primary]/tabs-list:has-[svg:not([data-icon])]:h-16',
    'not-supports-[anchor-scope:all]:data-active:shadow-[inset_0_-3px_var(--color-primary)]',
    className,
  )}
  {@attach ripple}
  {...restProps}
>
  <span
    class="flex min-w-7 items-center justify-center gap-2 group-data-active/tab:[anchor-name:--tab-label] group-data-[variant=primary]/tabs-list:has-[>svg:not([data-icon])]:flex-col group-data-[variant=primary]/tabs-list:has-[>svg:not([data-icon])]:gap-0.5"
  >
    {@render children?.()}
  </span>
</TabsPrimitive.Trigger>
