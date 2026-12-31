<script lang="ts">
  import { scaleBand } from 'd3-scale';
  import { BarChart } from 'layerchart';
  import { cubicInOut } from 'svelte/easing';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { date: '2024-07-15', running: 450, swimming: 300 },
    { date: '2024-07-16', running: 380, swimming: 420 },
    { date: '2024-07-17', running: 520, swimming: 120 },
    { date: '2024-07-18', running: 140, swimming: 550 },
    { date: '2024-07-19', running: 600, swimming: 350 },
    { date: '2024-07-20', running: 480, swimming: 400 },
  ];

  const chartConfig = {
    running: { label: 'Running', color: 'var(--color-chart-1)' },
    swimming: { label: 'Swimming', color: 'var(--color-chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header>
    <Card.Title>Tooltip - Advanced</Card.Title>
    <Card.Description>Tooltip with custom formatter and total.</Card.Description>
  </Card.Header>
  <Card.Content>
    <Chart.Container config={chartConfig}>
      <BarChart
        data={chartData}
        xScale={scaleBand().padding(0.25)}
        x="date"
        axis="x"
        rule={false}
        series={[
          {
            key: 'running',
            label: 'Running',
            color: chartConfig.running.color,
            props: { rounded: 'bottom' },
          },
          {
            key: 'swimming',
            label: 'Swimming',
            color: chartConfig.swimming.color,
          },
        ]}
        seriesLayout="stack"
        stackPadding={2}
        grid={false}
        highlight={false}
        props={{
          bars: {
            stroke: 'none',
            radius: 8,
            motion: { type: 'tween', duration: 500, easing: cubicInOut },
          },
          xAxis: {
            format: (d) =>
              new Date(d).toLocaleDateString('en-US', {
                weekday: 'short',
                timeZone: 'UTC',
              }),
            tickLabelProps: {
              svgProps: {
                y: 13,
              },
            },
          },
        }}
      >
        {#snippet tooltip()}
          <Chart.Tooltip hideLabel class="w-48">
            {#snippet formatter({ name, item, index, value, payload })}
              <span class="size-2.5 rounded-full" style:background-color={item.color}></span>
              {name}
              <span class="ms-auto type-label-lg text-on-surface tabular-nums">{value} kcal</span>
              {#if index === payload.length - 1}
                <div class="flex basis-full border-t border-outline-variant pt-2">
                  Total
                  <span class="ms-auto type-label-lg text-on-surface tabular-nums">
                    {payload.reduce((sum, p) => sum + Number(p.value), 0)} kcal
                  </span>
                </div>
              {/if}
            {/snippet}
          </Chart.Tooltip>
        {/snippet}
      </BarChart>
    </Chart.Container>
  </Card.Content>
</Card.Root>
