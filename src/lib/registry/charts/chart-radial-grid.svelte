<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { ArcChart } from 'layerchart';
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
    <Card.Title>Radial Chart - Grid</Card.Title>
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
        range={[90, -270]}
        maxValue={Math.max(...chartData.map((d) => d.visitors))}
        series={chartData.map((d) => ({
          key: d.browser,
          color: d.color,
          data: [d],
        }))}
        props={{
          arc: { track: false, motion: 'tween' },
          tooltip: { context: { hideDelay: 350 } },
        }}
      >
        {#snippet belowMarks()}
          <g class="fill-none stroke-outline-variant">
            {#each [36, 72, 108] as r (r)}
              <circle {r} />
            {/each}
            {#each [0, 45, 90, 135] as angle (angle)}
              <path d="M-108 0H108" transform="rotate({angle})" />
            {/each}
          </g>
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel nameKey="browser" />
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
