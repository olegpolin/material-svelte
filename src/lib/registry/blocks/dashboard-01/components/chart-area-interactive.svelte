<script lang="ts">
  import { scaleUtc } from 'd3-scale';
  import { curveMonotoneX } from 'd3-shape';
  import { AreaChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
  import { visitors } from '../data.js';

  let days = $state('30');

  const config = {
    desktop: { label: 'Desktop', color: 'var(--color-chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--color-chart-2)' },
  } satisfies Chart.ChartConfig;

  const format = (date: Date) =>
    date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
</script>

<Card.Root class="rounded-2xl bg-surface-container-low">
  <Card.Header class="flex flex-wrap items-center justify-between gap-4">
    <div>
      <h2 class="type-title-lg">Visitors</h2>
      <Card.Description>Desktop and mobile, per day</Card.Description>
    </div>
    <ToggleGroup.Root
      type="single"
      bind:value={() => days, (value) => (days = value || days)}
      aria-label="Time range"
    >
      <ToggleGroup.Item value="90">3 months</ToggleGroup.Item>
      <ToggleGroup.Item value="30">30 days</ToggleGroup.Item>
      <ToggleGroup.Item value="7">7 days</ToggleGroup.Item>
    </ToggleGroup.Root>
  </Card.Header>
  <Card.Content>
    <Chart.Container {config} class="aspect-auto h-64 w-full">
      <AreaChart
        legend
        data={visitors.slice(-Number(days))}
        x="date"
        xScale={scaleUtc()}
        series={[
          { key: 'mobile', label: 'Mobile', color: config.mobile.color },
          { key: 'desktop', label: 'Desktop', color: config.desktop.color },
        ]}
        seriesLayout="stack"
        props={{
          area: {
            curve: curveMonotoneX,
            fillOpacity: 0.24,
            line: { strokeWidth: 3 },
            motion: 'tween',
          },
          xAxis: { ticks: days === '7' ? 7 : undefined, format },
          yAxis: { format: () => '' },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip labelFormatter={format} />
        {/snippet}
      </AreaChart>
    </Chart.Container>
  </Card.Content>
</Card.Root>
