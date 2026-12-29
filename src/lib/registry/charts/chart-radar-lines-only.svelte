<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { scaleBand } from 'd3-scale';
  import { curveLinearClosed } from 'd3-shape';
  import { LineChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const chartData = [
    { month: 'January', desktop: 186, mobile: 160 },
    { month: 'February', desktop: 185, mobile: 170 },
    { month: 'March', desktop: 207, mobile: 180 },
    { month: 'April', desktop: 173, mobile: 160 },
    { month: 'May', desktop: 160, mobile: 190 },
    { month: 'June', desktop: 174, mobile: 204 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--color-chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--color-chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header class="text-center">
    <Card.Title>Radar Chart - Lines Only</Card.Title>
    <Card.Description>Showing total visitors for the last 6 months</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-64">
      <LineChart
        radial
        data={chartData}
        x="month"
        xScale={scaleBand()}
        padding={12}
        series={[
          {
            key: 'desktop',
            label: 'Desktop',
            color: chartConfig.desktop.color,
            props: { class: 'fill-none stroke-3' },
          },
          {
            key: 'mobile',
            label: 'Mobile',
            color: chartConfig.mobile.color,
            props: { class: 'fill-none stroke-3' },
          },
        ]}
        props={{
          spline: { curve: curveLinearClosed, motion: 'tween' },
          grid: { radialY: 'linear', x: false },
          yAxis: { format: () => '' },
          tooltip: { context: { mode: 'voronoi' } },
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
