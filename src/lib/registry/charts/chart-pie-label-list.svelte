<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { Arc, PieChart, Text } from 'layerchart';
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
    <Card.Title>Pie Chart - Label List</Card.Title>
    <Card.Description>January – June 2024</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-64">
      <PieChart
        cornerRadius={6}
        padAngle={0.03}
        data={chartData}
        key="browser"
        value="visitors"
        cRange={chartData.map((d) => d.color)}
        c="color"
        props={{
          pie: {
            motion: 'tween',
          },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel />
        {/snippet}
        {#snippet arc({ props, visibleData, index })}
          <!-- The label is black or white, whichever is easier to read on the slice. -->
          <Arc {...props}>
            {#snippet children({ centroid })}
              <Text
                value={visibleData[index].browser}
                x={centroid[0]}
                y={centroid[1]}
                textAnchor="middle"
                verticalAnchor="middle"
                class="capitalize"
                fill={`oklch(from ${visibleData[index].color} clamp(0, (0.68 - l) * 999, 1) 0 0)`}
              />
            {/snippet}
          </Arc>
        {/snippet}
      </PieChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="flex-col gap-1 text-center">
    <p class="flex items-center gap-2 type-label-lg">
      Trending up by 5.2% this month <Icon icon={trendingUpIcon} class="size-5" />
    </p>
    <p class="text-on-surface-variant">Showing total visitors for the last 6 months</p>
  </Card.Footer>
</Card.Root>
