<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { ArcChart, Text } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const chartData = [{ browser: 'safari', visitors: 1260, color: 'var(--color-safari)' }];

  const chartConfig = {
    visitors: { label: 'Visitors' },
    safari: { label: 'Safari', color: 'var(--color-chart-1)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header class="text-center">
    <Card.Title>Radial Chart - Shape</Card.Title>
    <Card.Description>Showing total visitors for the last 6 months</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-64">
      <ArcChart
        label="browser"
        value="visitors"
        outerRadius={88}
        innerRadius={66}
        trackOuterRadius={83}
        trackInnerRadius={72}
        padding={40}
        cornerRadius={20}
        range={[90, -270]}
        maxValue={chartData[0].visitors * 4}
        series={chartData.map((d) => ({
          key: d.browser,
          color: d.color,
          data: [d],
        }))}
        props={{
          arc: { track: { fill: 'var(--color-surface-container-highest)' }, motion: 'tween' },
          tooltip: { context: { hideDelay: 350 } },
        }}
        tooltipContext={false}
      >
        {#snippet aboveMarks()}
          <Text
            value={String(chartData[0].visitors)}
            textAnchor="middle"
            verticalAnchor="middle"
            class="fill-on-surface type-headline-md! type-emphasized!"
            dy={3}
          />
          <Text
            value="Visitors"
            textAnchor="middle"
            verticalAnchor="middle"
            class="fill-on-surface-variant"
            dy={22}
          />
        {/snippet}
      </ArcChart>
    </Chart.Container>
  </Card.Content>
  <Card.Footer class="flex-col gap-1 text-center">
    <p class="flex items-center gap-2 type-label-lg">
      Trending up by 5.2% this month <Icon icon={trendingUpIcon} class="size-5" />
    </p>
    <p class="text-on-surface-variant">January – June 2024</p>
  </Card.Footer>
</Card.Root>
