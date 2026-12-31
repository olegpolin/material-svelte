<script lang="ts">
  import { scaleUtc } from 'd3-scale';
  import { curveNatural } from 'd3-shape';
  import { Area, AreaChart, ChartClipPath, LinearGradient } from 'layerchart';
  import { cubicInOut } from 'svelte/easing';
  import * as Card from '#lib/components/ui/card/index.js';
  import * as Chart from '#lib/components/ui/chart/index.js';
  import * as Select from '#lib/components/ui/select/index.js';

  const chartData = [
    { date: new Date('2024-04-01'), desktop: 222, mobile: 150 },
    { date: new Date('2024-04-02'), desktop: 97, mobile: 180 },
    { date: new Date('2024-04-03'), desktop: 167, mobile: 120 },
    { date: new Date('2024-04-04'), desktop: 242, mobile: 260 },
    { date: new Date('2024-04-05'), desktop: 373, mobile: 290 },
    { date: new Date('2024-04-06'), desktop: 301, mobile: 340 },
    { date: new Date('2024-04-07'), desktop: 245, mobile: 180 },
    { date: new Date('2024-04-08'), desktop: 409, mobile: 320 },
    { date: new Date('2024-04-09'), desktop: 59, mobile: 110 },
    { date: new Date('2024-04-10'), desktop: 261, mobile: 190 },
    { date: new Date('2024-04-11'), desktop: 327, mobile: 350 },
    { date: new Date('2024-04-12'), desktop: 292, mobile: 210 },
    { date: new Date('2024-04-13'), desktop: 342, mobile: 380 },
    { date: new Date('2024-04-14'), desktop: 137, mobile: 220 },
    { date: new Date('2024-04-15'), desktop: 120, mobile: 170 },
    { date: new Date('2024-04-16'), desktop: 138, mobile: 190 },
    { date: new Date('2024-04-17'), desktop: 446, mobile: 360 },
    { date: new Date('2024-04-18'), desktop: 364, mobile: 410 },
    { date: new Date('2024-04-19'), desktop: 243, mobile: 180 },
    { date: new Date('2024-04-20'), desktop: 89, mobile: 150 },
    { date: new Date('2024-04-21'), desktop: 137, mobile: 200 },
    { date: new Date('2024-04-22'), desktop: 224, mobile: 170 },
    { date: new Date('2024-04-23'), desktop: 138, mobile: 230 },
    { date: new Date('2024-04-24'), desktop: 387, mobile: 290 },
    { date: new Date('2024-04-25'), desktop: 215, mobile: 250 },
    { date: new Date('2024-04-26'), desktop: 75, mobile: 130 },
    { date: new Date('2024-04-27'), desktop: 383, mobile: 420 },
    { date: new Date('2024-04-28'), desktop: 122, mobile: 180 },
    { date: new Date('2024-04-29'), desktop: 315, mobile: 240 },
    { date: new Date('2024-04-30'), desktop: 454, mobile: 380 },
    { date: new Date('2024-05-01'), desktop: 165, mobile: 220 },
    { date: new Date('2024-05-02'), desktop: 293, mobile: 310 },
    { date: new Date('2024-05-03'), desktop: 247, mobile: 190 },
    { date: new Date('2024-05-04'), desktop: 385, mobile: 420 },
    { date: new Date('2024-05-05'), desktop: 481, mobile: 390 },
    { date: new Date('2024-05-06'), desktop: 498, mobile: 520 },
    { date: new Date('2024-05-07'), desktop: 388, mobile: 300 },
    { date: new Date('2024-05-08'), desktop: 149, mobile: 210 },
    { date: new Date('2024-05-09'), desktop: 227, mobile: 180 },
    { date: new Date('2024-05-10'), desktop: 293, mobile: 330 },
    { date: new Date('2024-05-11'), desktop: 335, mobile: 270 },
    { date: new Date('2024-05-12'), desktop: 197, mobile: 240 },
    { date: new Date('2024-05-13'), desktop: 197, mobile: 160 },
    { date: new Date('2024-05-14'), desktop: 448, mobile: 490 },
    { date: new Date('2024-05-15'), desktop: 473, mobile: 380 },
    { date: new Date('2024-05-16'), desktop: 338, mobile: 400 },
    { date: new Date('2024-05-17'), desktop: 499, mobile: 420 },
    { date: new Date('2024-05-18'), desktop: 315, mobile: 350 },
    { date: new Date('2024-05-19'), desktop: 235, mobile: 180 },
    { date: new Date('2024-05-20'), desktop: 177, mobile: 230 },
    { date: new Date('2024-05-21'), desktop: 82, mobile: 140 },
    { date: new Date('2024-05-22'), desktop: 81, mobile: 120 },
    { date: new Date('2024-05-23'), desktop: 252, mobile: 290 },
    { date: new Date('2024-05-24'), desktop: 294, mobile: 220 },
    { date: new Date('2024-05-25'), desktop: 201, mobile: 250 },
    { date: new Date('2024-05-26'), desktop: 213, mobile: 170 },
    { date: new Date('2024-05-27'), desktop: 420, mobile: 460 },
    { date: new Date('2024-05-28'), desktop: 233, mobile: 190 },
    { date: new Date('2024-05-29'), desktop: 78, mobile: 130 },
    { date: new Date('2024-05-30'), desktop: 340, mobile: 280 },
    { date: new Date('2024-05-31'), desktop: 178, mobile: 230 },
    { date: new Date('2024-06-01'), desktop: 178, mobile: 200 },
    { date: new Date('2024-06-02'), desktop: 470, mobile: 410 },
    { date: new Date('2024-06-03'), desktop: 103, mobile: 160 },
    { date: new Date('2024-06-04'), desktop: 439, mobile: 380 },
    { date: new Date('2024-06-05'), desktop: 88, mobile: 140 },
    { date: new Date('2024-06-06'), desktop: 294, mobile: 250 },
    { date: new Date('2024-06-07'), desktop: 323, mobile: 370 },
    { date: new Date('2024-06-08'), desktop: 385, mobile: 320 },
    { date: new Date('2024-06-09'), desktop: 438, mobile: 480 },
    { date: new Date('2024-06-10'), desktop: 155, mobile: 200 },
    { date: new Date('2024-06-11'), desktop: 92, mobile: 150 },
    { date: new Date('2024-06-12'), desktop: 492, mobile: 420 },
    { date: new Date('2024-06-13'), desktop: 81, mobile: 130 },
    { date: new Date('2024-06-14'), desktop: 426, mobile: 380 },
    { date: new Date('2024-06-15'), desktop: 307, mobile: 350 },
    { date: new Date('2024-06-16'), desktop: 371, mobile: 310 },
    { date: new Date('2024-06-17'), desktop: 475, mobile: 520 },
    { date: new Date('2024-06-18'), desktop: 107, mobile: 170 },
    { date: new Date('2024-06-19'), desktop: 341, mobile: 290 },
    { date: new Date('2024-06-20'), desktop: 408, mobile: 450 },
    { date: new Date('2024-06-21'), desktop: 169, mobile: 210 },
    { date: new Date('2024-06-22'), desktop: 317, mobile: 270 },
    { date: new Date('2024-06-23'), desktop: 480, mobile: 530 },
    { date: new Date('2024-06-24'), desktop: 132, mobile: 180 },
    { date: new Date('2024-06-25'), desktop: 141, mobile: 190 },
    { date: new Date('2024-06-26'), desktop: 434, mobile: 380 },
    { date: new Date('2024-06-27'), desktop: 448, mobile: 490 },
    { date: new Date('2024-06-28'), desktop: 149, mobile: 200 },
    { date: new Date('2024-06-29'), desktop: 103, mobile: 160 },
    { date: new Date('2024-06-30'), desktop: 446, mobile: 400 },
  ];

  const ranges = { 90: 'Last 3 months', 30: 'Last 30 days', 7: 'Last 7 days' };

  let days = $state('90');

  const filteredData = $derived(chartData.slice(-Number(days)));

  const chartConfig = {
    desktop: { label: 'Desktop', color: 'var(--color-chart-1)' },
    mobile: { label: 'Mobile', color: 'var(--color-chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Card.Root variant="outlined">
  <Card.Header class="max-md:flex max-md:flex-col">
    <Card.Title>Area Chart - Interactive</Card.Title>
    <Card.Description>Showing total visitors for the last 3 months</Card.Description>
    <Card.Action class="max-md:mt-2">
      <Select.Root type="single" bind:value={days}>
        <Select.Trigger class="w-44" aria-label="Time range">
          {ranges[Number(days) as keyof typeof ranges]}
        </Select.Trigger>
        <Select.Content>
          <Select.Group>
            {#each Object.entries(ranges).reverse() as [value, label] (value)}
              <Select.Item {value} {label} />
            {/each}
          </Select.Group>
        </Select.Content>
      </Select.Root>
    </Card.Action>
  </Card.Header>
  <Card.Content>
    <Chart.Container config={chartConfig} class="aspect-auto h-64 w-full px-4">
      <AreaChart
        legend
        data={filteredData}
        x="date"
        xScale={scaleUtc()}
        axis="x"
        series={[
          {
            key: 'mobile',
            label: 'Mobile',
            color: chartConfig.mobile.color,
          },
          {
            key: 'desktop',
            label: 'Desktop',
            color: chartConfig.desktop.color,
          },
        ]}
        seriesLayout="stack"
        props={{
          xAxis: {
            ticks: days === '7' ? 7 : undefined,
            format: (v) =>
              v.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }),
          },
        }}
      >
        {#snippet marks({ context })}
          <ChartClipPath
            initialWidth={0}
            motion={{
              width: { type: 'tween', duration: 1000, easing: cubicInOut },
            }}
          >
            {#each context.series.visibleSeries as s (s.key)}
              <LinearGradient
                stops={[s.color ?? '', `color-mix(in oklab, ${s.color} 10%, transparent)`]}
                vertical
              >
                {#snippet children({ gradient })}
                  <Area
                    seriesKey={s.key}
                    curve={curveNatural}
                    fillOpacity={0.4}
                    line={{ strokeWidth: 2 }}
                    motion="tween"
                    {...s.props}
                    fill={gradient}
                  />
                {/snippet}
              </LinearGradient>
            {/each}
          </ChartClipPath>
        {/snippet}
        {#snippet tooltip()}
          <Chart.Tooltip
            labelFormatter={(v: Date) =>
              v.toLocaleDateString('en-US', { month: 'long', timeZone: 'UTC' })
            }
            indicator="line"
          />
        {/snippet}
      </AreaChart>
    </Chart.Container>
  </Card.Content>
</Card.Root>
