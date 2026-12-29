<script lang="ts">
  import trendingUpIcon from '@material-symbols/svg-600/rounded/trending_up.svg?raw';
  import { Arc, PieChart, Text } from 'layerchart';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Select from '#lib/components/ui/select/index.js';
  import ChartStyle from '#lib/components/ui/chart/chart-style.svelte';

  const desktopData = [
    { month: 'january', desktop: 186, color: 'var(--color-january)' },
    { month: 'february', desktop: 305, color: 'var(--color-february)' },
    { month: 'march', desktop: 237, color: 'var(--color-march)' },
    { month: 'april', desktop: 173, color: 'var(--color-april)' },
    { month: 'may', desktop: 209, color: 'var(--color-may)' },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop' },
    january: { label: 'January', color: 'var(--color-chart-1)' },
    february: { label: 'February', color: 'var(--color-chart-2)' },
    march: { label: 'March', color: 'var(--color-chart-3)' },
    april: { label: 'April', color: 'var(--color-chart-4)' },
    may: { label: 'May', color: 'var(--color-chart-5)' },
  } satisfies Chart.ChartConfig;

  const id = 'pie-interactive';

  let activeMonth = $state('january');

  const activeIndex = $derived(desktopData.findIndex((item) => item.month === activeMonth));
</script>

<Card.Root variant="outlined" data-chart={id}>
  <ChartStyle {id} config={chartConfig} />
  <Card.Header>
    <Card.Title>Pie Chart - Interactive</Card.Title>
    <Card.Description>January – June 2024</Card.Description>
    <Card.Action>
      <Select.Root type="single" bind:value={activeMonth}>
        <Select.Trigger class="w-40" aria-label="Month">
          <span
            class="size-2.5 shrink-0 rounded-full"
            style:background-color="var(--color-{activeMonth})"
          ></span>
          {chartConfig[activeMonth as keyof typeof chartConfig].label}
        </Select.Trigger>
        <Select.Content align="end">
          <Select.Group>
            {#each desktopData as { month } (month)}
              <Select.Item
                value={month}
                label={chartConfig[month as keyof typeof chartConfig].label}
              />
            {/each}
          </Select.Group>
        </Select.Content>
      </Select.Root>
    </Card.Action>
  </Card.Header>
  <Card.Content class="flex-1">
    <Chart.Container {id} config={chartConfig} class="mx-auto aspect-square max-h-64">
      <PieChart
        cornerRadius={6}
        padAngle={0.03}
        data={desktopData}
        label="month"
        key="month"
        value="desktop"
        c="color"
        props={{
          pie: {
            sort: (a, b) => {
              const monthOrder = ['january', 'february', 'march', 'april', 'may'];
              return monthOrder.indexOf(a.month) - monthOrder.indexOf(b.month);
            },
            motion: 'tween',
          },
        }}
        innerRadius={60}
        padding={29}
      >
        {#snippet aboveMarks()}
          <Text
            value={desktopData[activeIndex].desktop.toLocaleString()}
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
        {#snippet arc({ props, index })}
          {const isActive = $derived(index === activeIndex)}
          {const arcProps = $derived(
            isActive ? { ...props, outerRadius: 60, innerRadius: 105 } : props,
          )}

          {#if isActive}
            <g>
              <Arc {...arcProps} />
              <Arc {...arcProps} outerRadius={107} innerRadius={119} />
            </g>
          {:else}
            <Arc {...arcProps} />
          {/if}
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip
            labelKey="visitors"
            nameKey="month"
            indicator="line"
            labelFormatter={(_, payload) => {
              return chartConfig[payload?.[0].key as keyof typeof chartConfig].label;
            }}
          />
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
