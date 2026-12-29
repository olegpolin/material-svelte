<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { scaleBand } from 'd3-scale';
  import { Bar, BarChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const chartData = [
    { browser: 'chrome', visitors: 187, color: 'var(--color-chrome)' },
    { browser: 'safari', visitors: 200, color: 'var(--color-safari)' },
    { browser: 'firefox', visitors: 275, color: 'var(--color-firefox)' },
    { browser: 'edge', visitors: 173, color: 'var(--color-edge)' },
    { browser: 'other', visitors: 90, color: 'var(--color-other)' },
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
  <Card.Header>
    <Card.Title>Bar Chart - Active</Card.Title>
    <Card.Description>January – June 2024</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container config={chartConfig}>
      <BarChart
        data={chartData}
        x="browser"
        c="color"
        y="visitors"
        cRange={chartData.map((c) => c.color)}
        xScale={scaleBand().padding(0.25)}
        axis="x"
        rule={false}
        props={{
          xAxis: {
            format: (d) => chartConfig[d as keyof typeof chartConfig].label,
          },
          highlight: { area: { fill: 'none' } },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel nameKey="visitors" />
        {/snippet}
        {#snippet marks({ context })}
          {const s = $derived(context.series.visibleSeries[0])}
          {#each chartData as data, i (i)}
            {const active = $derived(i === 2)}
            <Bar
              seriesKey={s.key}
              {...s.props}
              {data}
              fill={data.color}
              fillOpacity={active ? 1 : 0.5}
              rounded="all"
              radius={active ? 20 : 12}
              motion="tween"
            />
          {/each}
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
