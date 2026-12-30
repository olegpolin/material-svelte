---
title: Chart
description: Beautiful charts. Built using LayerChart. Copy and paste into your apps.
doc: https://www.layerchart.com
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { scaleBand } from 'd3-scale';
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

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
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="w-full">
  <BarChart
    data={chartData}
    xScale={scaleBand().padding(0.25)}
    x="month"
    axis="x"
    legend
    seriesLayout="group"
    groupPadding={0.1}
    series={[
      { key: 'desktop', label: chartConfig.desktop.label, color: chartConfig.desktop.color },
      { key: 'mobile', label: chartConfig.mobile.label, color: chartConfig.mobile.color },
    ]}
    props={{
      bars: { stroke: 'none', rounded: 'all', radius: 12 },
      highlight: { area: { class: 'fill-on-surface/8', rx: 12 } },
      xAxis: { format: (month) => month.slice(0, 3) },
    }}
  >
    {#snippet tooltip()}
      <Chart.Tooltip />
    {/snippet}
  </BarChart>
</Chart.Container>
```

The [charts page](/charts) has 70 charts that you can copy into your app.

## Installation

<InstallCommand name="chart" />

## Usage

Build your chart with [LayerChart](https://www.layerchart.com) components, and bring in `Chart.Tooltip` where you need it. LayerChart is not wrapped, so you can use everything in its documentation.

```svelte
<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';
</script>

<Chart.Container config={chartConfig}>
  <BarChart data={chartData} x="month" y="desktop">
    {#snippet tooltip()}
      <Chart.Tooltip />
    {/snippet}
  </BarChart>
</Chart.Container>
```

## Your first chart

Start with your data, which can have any shape, and a config with a label and a color for each series. Then draw them with a `BarChart`.

```svelte run
<script lang="ts">
  import { scaleBand } from 'd3-scale';
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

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
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="w-full">
  <BarChart
    data={chartData}
    xScale={scaleBand().padding(0.25)}
    x="month"
    axis="x"
    tooltipContext={false}
    seriesLayout="group"
    groupPadding={0.1}
    series={[
      { key: 'desktop', label: chartConfig.desktop.label, color: chartConfig.desktop.color },
      { key: 'mobile', label: chartConfig.mobile.label, color: chartConfig.mobile.color },
    ]}
    props={{
      bars: { stroke: 'none', rounded: 'all', radius: 12 },
    }}
  />
</Chart.Container>
```

### Axis

The `props` prop passes props to the parts of the chart. Here, a `format` function shortens the names of the months.

```svelte run
<script lang="ts">
  import { scaleBand } from 'd3-scale';
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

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
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="w-full">
  <BarChart
    data={chartData}
    xScale={scaleBand().padding(0.25)}
    x="month"
    axis="x"
    tooltipContext={false}
    seriesLayout="group"
    groupPadding={0.1}
    series={[
      { key: 'desktop', label: chartConfig.desktop.label, color: chartConfig.desktop.color },
      { key: 'mobile', label: chartConfig.mobile.label, color: chartConfig.mobile.color },
    ]}
    props={{
      bars: { stroke: 'none', rounded: 'all', radius: 12 },
      xAxis: { format: (month) => month.slice(0, 3) },
    }}
  />
</Chart.Container>
```

### Tooltip

Replace `tooltipContext={false}` with a `tooltip` snippet that contains `Chart.Tooltip`.

```svelte run
<script lang="ts">
  import { scaleBand } from 'd3-scale';
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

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
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="w-full">
  <BarChart
    data={chartData}
    xScale={scaleBand().padding(0.25)}
    x="month"
    axis="x"
    seriesLayout="group"
    groupPadding={0.1}
    series={[
      { key: 'desktop', label: chartConfig.desktop.label, color: chartConfig.desktop.color },
      { key: 'mobile', label: chartConfig.mobile.label, color: chartConfig.mobile.color },
    ]}
    props={{
      bars: { stroke: 'none', rounded: 'all', radius: 12 },
      highlight: { area: { class: 'fill-on-surface/8', rx: 12 } },
      xAxis: { format: (month) => month.slice(0, 3) },
    }}
  >
    {#snippet tooltip()}
      <Chart.Tooltip />
    {/snippet}
  </BarChart>
</Chart.Container>
```

### Legend

Set the `legend` prop. Click a series in the legend to show only that one.

```svelte run
<script lang="ts">
  import { scaleBand } from 'd3-scale';
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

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
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="w-full">
  <BarChart
    data={chartData}
    xScale={scaleBand().padding(0.25)}
    x="month"
    axis="x"
    legend
    seriesLayout="group"
    groupPadding={0.1}
    series={[
      { key: 'desktop', label: chartConfig.desktop.label, color: chartConfig.desktop.color },
      { key: 'mobile', label: chartConfig.mobile.label, color: chartConfig.mobile.color },
    ]}
    props={{
      bars: { stroke: 'none', rounded: 'all', radius: 12 },
      highlight: { area: { class: 'fill-on-surface/8', rx: 12 } },
      xAxis: { format: (month) => month.slice(0, 3) },
    }}
  >
    {#snippet tooltip()}
      <Chart.Tooltip />
    {/snippet}
  </BarChart>
</Chart.Container>
```

## Chart config

The config holds the labels, icons and colors. It is separate from the data, so that charts can share it.

```svelte
<script lang="ts">
  import computerIcon from '@material-symbols/svg-600/rounded/computer.svg?raw';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartConfig = {
    desktop: {
      label: 'Desktop',
      icon: computerIcon,
      color: 'var(--color-chart-1)',
    },
    mobile: {
      label: 'Mobile',
      // Instead of a color, a theme with one for each mode.
      theme: { light: '#7d5260', dark: '#efb8c8' },
    },
  } satisfies Chart.ChartConfig;
</script>
```

## Colors

The theme has five chart colors, from `--color-chart-1` to `--color-chart-5`. They are made from the color roles, so they follow your theme and dark mode. Use them in order: neighbors differ in lightness, which keeps them apart for people who are color blind.

Inside the chart, each color of the config is available as `--color-KEY`.

```svelte
<Bar fill="var(--color-desktop)" />
```

It also works in the data and in classes.

```ts
const chartData = [
  { browser: 'chrome', visitors: 275, color: 'var(--color-chrome)' },
  { browser: 'safari', visitors: 200, color: 'var(--color-safari)' },
];
```

```svelte
<Text class="fill-(--color-desktop)" />
```

## Tooltip

A tooltip has a label, and a name, an indicator and a value for each series.

### Indicator

Set `indicator` to `dot`, `line` or `dashed`, or remove it with `hideIndicator`.

```svelte run
<script lang="ts">
  import { scaleBand } from 'd3-scale';
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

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
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="w-full">
  <BarChart
    data={chartData}
    xScale={scaleBand().padding(0.25)}
    x="month"
    axis="x"
    seriesLayout="group"
    groupPadding={0.1}
    series={[
      { key: 'desktop', label: chartConfig.desktop.label, color: chartConfig.desktop.color },
      { key: 'mobile', label: chartConfig.mobile.label, color: chartConfig.mobile.color },
    ]}
    props={{
      bars: { stroke: 'none', rounded: 'all', radius: 12 },
      highlight: { area: { class: 'fill-on-surface/8', rx: 12 } },
      xAxis: { format: (month) => month.slice(0, 3) },
    }}
  >
    {#snippet tooltip()}
      <Chart.Tooltip indicator="line" />
    {/snippet}
  </BarChart>
</Chart.Container>
```

### Icons

An `icon` in the config takes the place of the indicator.

```svelte run
<script lang="ts">
  import computerIcon from '@material-symbols/svg-600/rounded/computer.svg?raw';
  import mobileIcon from '@material-symbols/svg-600/rounded/mobile.svg?raw';
  import { scaleBand } from 'd3-scale';
  import { BarChart } from 'layerchart';
  import * as Chart from '#lib/components/ui/chart/index.js';

  const chartData = [
    { month: 'January', desktop: 186, mobile: 80 },
    { month: 'February', desktop: 305, mobile: 200 },
    { month: 'March', desktop: 237, mobile: 120 },
    { month: 'April', desktop: 73, mobile: 190 },
    { month: 'May', desktop: 209, mobile: 130 },
    { month: 'June', desktop: 214, mobile: 140 },
  ];

  const chartConfig = {
    desktop: { label: 'Desktop', icon: computerIcon, color: 'var(--color-chart-1)' },
    mobile: { label: 'Mobile', icon: mobileIcon, color: 'var(--color-chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Chart.Container config={chartConfig} class="w-full">
  <BarChart
    data={chartData}
    xScale={scaleBand().padding(0.25)}
    x="month"
    axis="x"
    seriesLayout="group"
    groupPadding={0.1}
    series={[
      { key: 'desktop', label: chartConfig.desktop.label, color: chartConfig.desktop.color },
      { key: 'mobile', label: chartConfig.mobile.label, color: chartConfig.mobile.color },
    ]}
    props={{
      bars: { stroke: 'none', rounded: 'all', radius: 12 },
      highlight: { area: { class: 'fill-on-surface/8', rx: 12 } },
      xAxis: { format: (month) => month.slice(0, 3) },
    }}
  >
    {#snippet tooltip()}
      <Chart.Tooltip hideLabel />
    {/snippet}
  </BarChart>
</Chart.Container>
```

### Label and names

Use `labelKey` and `nameKey` to take the label and the names from another key of the config or the data. This tooltip has "Total visitors" as its label, and the browsers as names.

```svelte
<script lang="ts">
  const chartData = [
    { browser: 'chrome', visitors: 187, color: 'var(--color-chrome)' },
    { browser: 'safari', visitors: 200, color: 'var(--color-safari)' },
  ];

  const chartConfig = {
    visitors: { label: 'Total visitors' },
    chrome: { label: 'Chrome', color: 'var(--color-chart-1)' },
    safari: { label: 'Safari', color: 'var(--color-chart-2)' },
  } satisfies Chart.ChartConfig;
</script>

<Chart.Tooltip labelKey="visitors" nameKey="browser" />
```

### Props

| Prop             | Type                         | Description                                  |
| ---------------- | ---------------------------- | -------------------------------------------- |
| `labelKey`       | `string`                     | The config or data key to use for the label. |
| `nameKey`        | `string`                     | The config or data key to use for the names. |
| `indicator`      | `dot`, `line` or `dashed`    | The style of the indicator.                  |
| `hideLabel`      | `boolean`                    | Hides the label.                             |
| `hideIndicator`  | `boolean`                    | Hides the indicator.                         |
| `label`          | `string`                     | A custom label.                              |
| `labelClassName` | `string`                     | Classes for the label.                       |
| `color`          | `string`                     | One color for all indicators.                |
| `labelFormatter` | `(value, payload) => string` | Formats the label.                           |
| `formatter`      | `Snippet`                    | Renders each row of the tooltip.             |
