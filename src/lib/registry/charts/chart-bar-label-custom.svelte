<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { scaleBand } from 'd3-scale';
  import { BarChart } from 'layerchart';
  import { cubicInOut } from 'svelte/easing';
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
    label: { color: 'var(--color-surface)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header>
    <Card.Title>Bar Chart - Custom Label</Card.Title>
    <Card.Description>January – June 2024</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container config={chartConfig}>
      <BarChart
        labels={{ offset: 12 }}
        data={chartData}
        orientation="horizontal"
        yScale={scaleBand().padding(0.25)}
        y="month"
        axis="y"
        rule={false}
        series={[{ key: 'desktop', label: 'Desktop', color: chartConfig.desktop.color }]}
        padding={{ right: 16 }}
        props={{
          bars: {
            stroke: 'none',
            radius: 8,
            rounded: 'all',
            motion: { type: 'tween', duration: 500, easing: cubicInOut },
          },
          highlight: { area: { fill: 'none' } },
          yAxis: {
            tickLabelProps: {
              textAnchor: 'start',
              dx: 6,
              class: 'stroke-none fill-surface!',
            },
            tickLength: 0,
          },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel />
        {/snippet}
      </BarChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="flex-col items-start gap-1">
    <p class="flex items-center gap-2 type-label-lg">
      Trending up by 5.2% this month <Icon icon={trendingUpIcon} class="size-5" />
    </p>
    <p class="text-on-surface-variant">Showing total visitors for the last 6 months</p>
  </Card.Footer>
</Card.Root>
