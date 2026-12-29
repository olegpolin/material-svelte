<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { Arc, PieChart } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const desktopData = [
    { month: 'january', desktop: 186, color: 'var(--color-january)' },
    { month: 'february', desktop: 305, color: 'var(--color-february)' },
    { month: 'march', desktop: 237, color: 'var(--color-march)' },
    { month: 'april', desktop: 173, color: 'var(--color-april)' },
    { month: 'may', desktop: 209, color: 'var(--color-may)' },
  ];

  const mobileData = [
    { month: 'january', mobile: 80, color: 'var(--color-january)' },
    { month: 'february', mobile: 200, color: 'var(--color-february)' },
    { month: 'march', mobile: 120, color: 'var(--color-march)' },
    { month: 'april', mobile: 190, color: 'var(--color-april)' },
    { month: 'may', mobile: 130, color: 'var(--color-may)' },
  ];

  type PieDataItem = { month: string; value: number; color: string };

  const monthOrder = ['january', 'february', 'march', 'april', 'may'];

  const sortMonths = (a: PieDataItem, b: PieDataItem) => {
    return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
  };

  const chartConfig = {
    desktop: { label: 'Desktop' },
    mobile: { label: 'Mobile' },
    january: { label: 'January', color: 'var(--color-chart-1)' },
    february: { label: 'February', color: 'var(--color-chart-2)' },
    march: { label: 'March', color: 'var(--color-chart-3)' },
    april: { label: 'April', color: 'var(--color-chart-4)' },
    may: { label: 'May', color: 'var(--color-chart-5)' },
  } satisfies Chart.ChartConfig;

  const tooltipLabelFormatter = (_: unknown, payload: Array<{ key: string }>) => {
    return chartConfig[payload?.[0].key as keyof typeof chartConfig].label;
  };
</script>

<Card.Root variant="outlined">
  <Card.Header class="text-center">
    <Card.Title>Pie Chart - Stacked</Card.Title>
    <Card.Description>January – June 2024</Card.Description>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container config={chartConfig} class="mx-auto aspect-square max-h-64">
      <PieChart
        cornerRadius={6}
        padAngle={0.03}
        key="month"
        label="month"
        c="color"
        props={{
          pie: {
            sort: sortMonths,
            motion: 'tween',
          },
          tooltip: {
            context: {
              hideDelay: 250,
            },
          },
        }}
        series={[
          {
            key: 'desktop',
            value: 'value',
            data: desktopData.map((d) => ({
              month: d.month,
              value: d.desktop,
              color: d.color,
            })),
            props: { innerRadius: -20 },
          },
          {
            key: 'mobile',
            value: 'value',
            data: mobileData.map((d) => ({
              month: d.month,
              value: d.mobile,
              color: d.color,
            })),
            props: { outerRadius: -30 },
          },
        ]}
        padding={29}
      >
        {#snippet arc({ props })}
          <Arc {...props} fill={props.data.color} />
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip nameKey="month" indicator="line" labelFormatter={tooltipLabelFormatter} />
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
