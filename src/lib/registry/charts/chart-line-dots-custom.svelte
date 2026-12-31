<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { scaleUtc } from 'd3-scale';
  import { curveNatural } from 'd3-shape';
  import { LineChart, Points } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cookie9Sided } from '#lib/registry/lib/shapes.js';

  const chartData = [
    { date: new Date('2024-01-01'), desktop: 186 },
    { date: new Date('2024-02-01'), desktop: 305 },
    { date: new Date('2024-03-01'), desktop: 237 },
    { date: new Date('2024-04-01'), desktop: 73 },
    { date: new Date('2024-05-01'), desktop: 209 },
    { date: new Date('2024-06-01'), desktop: 214 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--color-chart-1)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header>
    <Card.Title>Line Chart - Dots Custom</Card.Title>
    <Card.Description>Showing total visitors for the last 6 months</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container config={chartConfig}>
      <LineChart
        data={chartData}
        x="date"
        xScale={scaleUtc()}
        axis="x"
        series={[
          {
            key: 'desktop',
            label: 'Desktop',
            color: chartConfig.desktop.color,
          },
        ]}
        props={{
          spline: { curve: curveNatural, motion: 'tween', strokeWidth: 3 },
          highlight: {
            points: {
              motion: 'none',
              r: 3,
            },
          },
          xAxis: {
            format: (v: Date) => v.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
          },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel />
        {/snippet}
        {#snippet points({ context })}
          {#each context.series.visibleSeries as s (s.key)}
            <Points seriesKey={s.key} {...s.props}>
              {#snippet children({ points })}
                {#each points as p, i (i)}
                  <rect
                    x={p.x - 10}
                    y={p.y - 10}
                    width="20"
                    height="20"
                    fill="var(--color-desktop)"
                    style:clip-path={cookie9Sided}
                  />
                {/each}
              {/snippet}
            </Points>
          {/each}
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
