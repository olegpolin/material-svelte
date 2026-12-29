<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { PieChart, Text } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const chartData = [{ month: 'january', desktop: 1260, mobile: 570 }];

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--color-chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--color-chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header class="text-center">
    <Card.Title>Radial Chart - Stacked</Card.Title>
    <Card.Description>January – June 2024</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-64">
      <PieChart
        data={[
          { platform: 'mobile', visitors: 570, color: chartConfig.mobile.color },
          { platform: 'desktop', visitors: 1260, color: chartConfig.desktop.color },
        ]}
        key="platform"
        value="visitors"
        c="color"
        innerRadius={76}
        padding={29}
        range={[-90, 90]}
        props={{ pie: { sort: null } }}
        cornerRadius={8}
        padAngle={0.03}
      >
        {#snippet aboveMarks()}
          <Text
            value={String(chartData[0].desktop + chartData[0].mobile)}
            textAnchor="middle"
            verticalAnchor="middle"
            class="fill-on-surface type-headline-md! type-emphasized!"
            dy={-24}
          />
          <Text
            value="Visitors"
            textAnchor="middle"
            verticalAnchor="middle"
            class="fill-on-surface-variant"
            dy={-4}
          />
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel />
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
