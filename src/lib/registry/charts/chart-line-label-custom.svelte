<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { scaleBand } from 'd3-scale';
  import { curveNatural } from 'd3-shape';
  import { LineChart, Points } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const chartData = [
    { browser: 'chrome', visitors: 275, color: 'var(--color-chrome)' },
    { browser: 'safari', visitors: 200, color: 'var(--color-safari)' },
    { browser: 'firefox', visitors: 187, color: 'var(--color-firefox)' },
    { browser: 'edge', visitors: 173, color: 'var(--color-edge)' },
    { browser: 'other', visitors: 90, color: 'var(--color-other)' },
  ];

  const chartConfig = {
    visitors: { label: 'Visitors', color: 'var(--color-outline-variant)' },
    chrome: { label: 'Chrome', color: 'var(--color-chart-1)' },
    safari: { label: 'Safari', color: 'var(--color-chart-2)' },
    firefox: { label: 'Firefox', color: 'var(--color-chart-3)' },
    edge: { label: 'Edge', color: 'var(--color-chart-4)' },
    other: { label: 'Other', color: 'var(--color-chart-5)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header>
    <Card.Title>Line Chart - Custom Label</Card.Title>
    <Card.Description>Showing total visitors for the last 6 months</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container config={chartConfig}>
      <LineChart
        data={chartData}
        y="visitors"
        yPadding={[0, 25]}
        x="browser"
        axis={false}
        labels={{
          offset: 12,
          value: (d) => chartConfig[d.browser as keyof typeof chartConfig].label,
        }}
        xScale={scaleBand()}
        props={{
          spline: {
            curve: curveNatural,
            motion: 'tween',
            strokeWidth: 3,
            stroke: 'var(--color-visitors)',
          },
        }}
      >
        {#snippet points()}
          <Points>
            {#snippet children({ points })}
              {#each points as { x, y, data } (data.browser)}
                <circle cx={x} cy={y} r="6" fill={data.color} />
              {/each}
            {/snippet}
          </Points>
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel />
        {/snippet}
      </LineChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="flex-col items-start gap-1">
    <p class="flex items-center gap-2 type-label-lg">
      Trending up by 5.2% this month <Icon icon={trendingUpIcon} class="size-5" />
    </p>
    <p class="text-on-surface-variant">January – June 2024</p>
  </Card.Footer>
</Card.Root>
