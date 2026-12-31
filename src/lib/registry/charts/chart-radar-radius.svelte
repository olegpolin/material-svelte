<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { scaleBand } from 'd3-scale';
  import { curveLinearClosed } from 'd3-shape';
  import { Axis, LineChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const chartData = [
    { month: 'January', desktop: 186, mobile: 80 },
    { month: 'February', desktop: 305, mobile: 200 },
    { month: 'March', desktop: 237, mobile: 120 },
    { month: 'April', desktop: 73, mobile: 190 },
    { month: 'May', desktop: 209, mobile: 130 },
    { month: 'June', desktop: 214, mobile: 140 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--color-chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--color-chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header class="text-center">
    <Card.Title>Radar Chart - Radius Axis</Card.Title>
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
            props: {
              fill: chartConfig.desktop.color,
              fillOpacity: 0.4,
            },
          },
          {
            key: 'mobile',
            label: 'Mobile',
            color: chartConfig.mobile.color,
            props: {
              fill: chartConfig.mobile.color,
              fillOpacity: 0.4,
            },
          },
        ]}
        radial
        x="month"
        y="desktop"
        xScale={scaleBand()}
        padding={12}
        props={{
          spline: {
            curve: curveLinearClosed,
            strokeWidth: 2,
            motion: 'tween',
          },
          xAxis: {
            placement: 'angle',
            format: () => '',
          },
          yAxis: {
            format: 'metric',

            tickLabelProps: {
              class: 'fill-surface!',
            },
          },
          grid: {
            yTicks: 6,
            radialY: 'linear',
          },
          tooltip: {
            context: {
              mode: 'voronoi',
            },
          },
          highlight: {
            lines: false,
            points: { r: 4 },
          },
        }}
      >
        {#snippet axis()}
          <Axis placement="angle" format={() => ''} />
          <Axis placement="radius" format="metric" tickLabelProps={{ class: 'fill-surface!' }} />
        {/snippet}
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
