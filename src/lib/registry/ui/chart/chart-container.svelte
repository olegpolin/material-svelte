<script lang="ts">
  import { cn, type WithElementRef } from '#lib/utils.js';
  import ChartStyle from './chart-style.svelte';
  import { setChartContext, type ChartConfig } from './chart-utils.js';
  import type { HTMLAttributes } from 'svelte/elements';

  const uid = $props.id();

  let {
    ref = $bindable(null),
    id = uid,
    class: className,
    children,
    config,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> & {
    config: ChartConfig;
  } = $props();

  const chartId = $derived(`chart-${id || uid.replace(/:/g, '')}`);

  setChartContext({
    get config() {
      return config;
    },
  });
</script>

<div
  bind:this={ref}
  data-chart={chartId}
  data-slot="chart"
  class={cn(
    'flex aspect-video justify-center overflow-visible type-body-sm text-on-surface-variant',
    '[&_.lc-root-container]:w-full [&_.lc-text-svg]:overflow-visible',

    // Grid, without the axis lines and tick marks that would double it
    '[&_.lc-grid-y-radial-circle]:stroke-outline-variant/60 [&_.lc-line]:stroke-outline-variant/60 [&_.lc-path[class*=lc-grid]]:stroke-outline-variant/60',
    '[&_.lc-axis-tick]:stroke-0 [&_.lc-rule-x-line:not(.lc-grid-x-rule)]:stroke-0 [&_.lc-rule-y-line:not(.lc-grid-y-rule)]:stroke-0',

    // Text
    '[&_.lc-text]:text-[length:inherit] [&_text]:stroke-transparent',
    '[&_.lc-axis-tick-label]:fill-on-surface-variant [&_.lc-axis-tick-label]:font-normal',
    '[&_.lc-labels-text:not([fill])]:fill-on-surface',

    // Marks
    '[stroke-linecap:round] [stroke-linejoin:round] [&_.lc-area-path]:opacity-100',

    // Hover
    '[&_.lc-highlight-line]:stroke-0 [&_.lc-highlight-line]:opacity-100 [&_.lc-highlight-point]:stroke-transparent [&_.lc-highlight-point]:opacity-100',
    '[&_.lc-layout-svg-g]:fill-transparent [&_.lc-tooltip-rects-g]:fill-transparent',

    // Legend
    '[&_.lc-legend-swatch-group]:items-center [&_.lc-legend-swatch-group]:gap-4',
    '[&_.lc-legend-swatch-button]:items-center [&_.lc-legend-swatch-button]:gap-2',
    '[&_.lc-legend-swatch]:size-2.5 [&_.lc-legend-swatch-label]:text-[length:inherit]',
    className,
  )}
  {...restProps}
>
  <ChartStyle id={chartId} {config} />
  {@render children?.()}
</div>
