---
title: Range Calendar
description: A calendar component that allows users to select a range of dates.
doc: https://bits-ui.com/docs/components/range-calendar
api: https://bits-ui.com/docs/components/range-calendar#api-reference
material: https://m3.material.io/components/date-pickers/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone()).set({ day: 9 });

  let value = $state({ start, end: start.add({ days: 9 }) });
</script>

<RangeCalendar bind:value />
```

## Installation

<InstallCommand name="range-calendar" />

## Usage

```svelte
<script lang="ts">
  import type { DateRange } from 'bits-ui';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  let value = $state<DateRange>();
</script>

<RangeCalendar bind:value />
```

It has the same options as the [Calendar](/docs/components/calendar). To put it in a popover or a dialog, see [Date Picker](/docs/components/date-picker).

## Multiple months

Use `numberOfMonths` to show more than one month. The months are next to each other if there is room for that.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone()).set({ day: 24 });

  let value = $state({ start, end: start.add({ days: 14 }) });
</script>

<RangeCalendar
  bind:value
  placeholder={start}
  numberOfMonths={2}
  disableDaysOutsideMonth
  class="w-90"
/>
```

## Length of the range

Use `minDays` and `maxDays` to limit how long the range can be.

```svelte run
<script lang="ts">
  import type { DateRange } from 'bits-ui';
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone());

  let value = $state<DateRange>({ start, end: start.add({ days: 2 }) });
</script>

<RangeCalendar bind:value minDays={2} maxDays={7} minValue={start} />
```

## Custom days

Use the `day` snippet to add something to the days, and the `--cell-size` variable to make room for it.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, isWeekend, today } from '@internationalized/date';
  import { Day, RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const start = today(getLocalTimeZone()).set({ day: 8 });

  let value = $state({ start, end: start.add({ days: 4 }) });
</script>

<RangeCalendar bind:value captionLayout="dropdown" monthFormat="long" class="[--cell-size:56px]">
  {#snippet day({ day, outsideMonth })}
    <Day>
      {day.day}
      {#if !outsideMonth}
        <span class="-mt-1">{isWeekend(day, 'en-US') ? '$120' : '$100'}</span>
      {/if}
    </Day>
  {/snippet}
</RangeCalendar>
```
