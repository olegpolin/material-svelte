<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { Arc, ArcChart, Text } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const chartData = [
    { browser: 'other', visitors: 90, color: 'var(--color-other)' },
    { browser: 'edge', visitors: 173, color: 'var(--color-edge)' },
    { browser: 'firefox', visitors: 187, color: 'var(--color-firefox)' },
    { browser: 'safari', visitors: 200, color: 'var(--color-safari)' },
    { browser: 'chrome', visitors: 275, color: 'var(--color-chrome)' },
  ];

  const chartConfig = {
    visitors: { label: 'Visitors' },
    chrome: { label: 'Chrome', color: 'var(--color-chart-1)' },
    safari: { label: 'Safari', color: 'var(--color-chart-2)' },
    firefox: { label: 'Firefox', color: 'var(--color-chart-3)' },
    edge: { label: 'Edge', color: 'var(--color-chart-4)' },
    other: { label: 'Other', color: 'var(--color-chart-5)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header class="text-center">
    <Card.Title>Radial Chart - Label</Card.Title>
    <Card.Description>Showing total visitors for the last 6 months</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-64">
      <ArcChart
        label="browser"
        value="visitors"
        outerRadius={-17}
        innerRadius={-12.5}
        padding={20}
        cornerRadius={20}
        range={[180, -180]}
        maxValue={Math.max(...chartData.map((d) => d.visitors))}
        series={chartData.map((d) => ({
          key: d.browser,
          color: d.color,
          data: [d],
          label: d.browser,
        }))}
        props={{
          arc: { track: { fill: 'var(--color-surface-container-highest)' }, motion: 'tween' },
          tooltip: { context: { hideDelay: 350 } },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel nameKey="browser" />
        {/snippet}
        {#snippet arc({ props, seriesIndex, context })}
          <!-- The label is black or white, whichever is easier to read on the bar. -->
          <Arc {...props}>
            {#snippet children({ getTrackTextProps })}
              <Text
                {...getTrackTextProps('middle', { startOffset: '1%' })}
                class="pointer-events-none capitalize select-none"
                value={context.series.visibleSeries[seriesIndex].label}
                fill={`oklch(from ${chartData[seriesIndex].color} clamp(0, (0.68 - l) * 999, 1) 0 0)`}
              />
            {/snippet}
          </Arc>
        {/snippet}
      </ArcChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="flex-col gap-1 text-center">
    <p class="flex items-center gap-2 type-label-lg">
      Trending up by 5.2% this month <Icon icon={trendingUpIcon} class="size-5" />
    </p>
    <p class="text-on-surface-variant">January – June 2024</p>
  </Card.Footer>
</Card.Root>
