<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { scaleBand } from 'd3-scale';
  import { curveLinearClosed } from 'd3-shape';
  import { LineChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const chartData = [
    { month: 'January', desktop: 186 },
    { month: 'February', desktop: 285 },
    { month: 'March', desktop: 237 },
    { month: 'April', desktop: 203 },
    { month: 'May', desktop: 209 },
    { month: 'June', desktop: 264 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--color-chart-1)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header class="text-center">
    <Card.Title>Radar Chart - Grid Circle Filled</Card.Title>
    <Card.Description>Showing total visitors for the last 6 months</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-64">
      <LineChart
        data={chartData}
        series={[
          {
            key: 'desktop',
            label: 'Desktop',
            color: chartConfig.desktop.color,
          },
        ]}
        radial
        x="month"
        xScale={scaleBand()}
        padding={12}
        yPadding={[0, 8]}
        props={{
          spline: {
            curve: curveLinearClosed,
            fill: 'var(--color-desktop)',
            fillOpacity: 0.5,
            strokeWidth: 2,
            motion: 'tween',
          },
          xAxis: {
            tickLength: 0,
          },
          yAxis: {
            format: () => '',
          },
          grid: {
            radialY: 'circle',
            class: 'fill-(--color-desktop)',
            classes: {
              line: 'fill-(--color-desktop) opacity-20!',
            },
          },
          tooltip: {
            context: {
              mode: 'voronoi',
            },
          },
          highlight: {
            lines: false,
          },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip />
        {/snippet}
      </LineChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="flex-col gap-1 text-center">
    <p class="flex items-center gap-2 type-label-lg">
      Trending up by 5.2% this month <Icon icon={trendingUpIcon} class="size-5" />
    </p>
    <p class="text-on-surface-variant">January – June 2024</p>
  </Card.Footer>
</Card.Root>
