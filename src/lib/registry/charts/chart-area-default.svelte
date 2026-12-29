<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { scaleUtc } from 'd3-scale';
  import { curveNatural } from 'd3-shape';
  import { AreaChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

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
    <Card.Title>Area Chart</Card.Title>
    <Card.Description>Showing total visitors for the last 6 months</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container config={chartConfig}>
      <AreaChart
        data={chartData}
        x="date"
        xScale={scaleUtc()}
        series={[
          {
            key: 'desktop',
            label: 'Desktop',
            color: chartConfig.desktop.color,
          },
        ]}
        axis="x"
        props={{
          area: {
            curve: curveNatural,
            fillOpacity: 0.4,
            line: { strokeWidth: 2 },
            motion: 'tween',
          },
          xAxis: {
            format: (v: Date) => v.toLocaleDateString('en-US', { month: 'short', timeZone: 'UTC' }),
          },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip
            labelFormatter={(v: Date) =>
              v.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })
            }
            indicator="line"
          />
        {/snippet}
      </AreaChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="flex-col items-start gap-1">
    <p class="flex items-center gap-2 type-label-lg">
      Trending up by 5.2% this month <Icon icon={trendingUpIcon} class="size-5" />
    </p>
    <p class="text-on-surface-variant">January – June 2024</p>
  </Card.Footer>
</Card.Root>
