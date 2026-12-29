---
title: Calendar
description: A calendar component that allows users to select a date or a range of dates.
doc: https://bits-ui.com/docs/components/calendar
api: https://bits-ui.com/docs/components/calendar#api-reference
material: https://m3.material.io/components/date-pickers/overview
---

<script>
  import InstallCommand from '#lib/components/install-command.svelte';
</script>

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  const now = today(getLocalTimeZone());

  let value = $state<DateValue | undefined>(now.set({ day: 17 }));
</script>

<Calendar type="single" bind:value captionLayout="dropdown" monthFormat="long" />
```

## Installation

<InstallCommand name="calendar" />

## Usage

```svelte
<script lang="ts">
  import { getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  let value = $state<DateValue | undefined>(today(getLocalTimeZone()));
</script>

<Calendar type="single" bind:value />
```

Dates come from the [@internationalized/date](https://react-spectrum.adobe.com/internationalized/date/index.html) package. The calendar has its own container, except inside a card, a dialog or a popover.

To build a date picker, see [Date Picker](/docs/components/date-picker). To select a range of dates, use the [Range Calendar](/docs/components/range-calendar).

## Month and year menus

Use the `captionLayout` prop to replace the label with menus. It can be `label`, `dropdown`, `dropdown-months` or `dropdown-years`.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  const year = today(getLocalTimeZone()).year;
</script>

<Calendar
  type="single"
  captionLayout="dropdown"
  years={Array.from({ length: 21 }, (_, i) => year - 10 + i)}
/>
```

## Multiple dates

Set `type` to `multiple` to select more than one date.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  const now = today(getLocalTimeZone());

  let value = $state<DateValue[]>([
    now.set({ day: 9 }),
    now.set({ day: 12 }),
    now.set({ day: 20 }),
  ]);
</script>

<Calendar type="multiple" bind:value />
```

## Multiple months

Use `numberOfMonths` to show more than one month. The months are next to each other if there is room for that. Set `disableDaysOutsideMonth` to hide the days of the months before and after.

```svelte run
<script lang="ts">
  import { Calendar } from '#lib/components/ui/calendar/index.js';
</script>

<Calendar type="single" numberOfMonths={2} disableDaysOutsideMonth class="w-90" />
```

## Presets

Bind `placeholder` to control which month is visible.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Card from '#lib/components/ui/card/index.js';

  const now = today(getLocalTimeZone());
  const presets = [
    { label: 'Today', days: 0 },
    { label: 'Tomorrow', days: 1 },
    { label: 'In 3 days', days: 3 },
    { label: 'In a week', days: 7 },
    { label: 'In 2 weeks', days: 14 },
  ];

  let value = $state<DateValue | undefined>(now);
  let placeholder = $state<DateValue>(now);
</script>

<Card.Root class="w-90 max-w-full gap-0 p-0">
  <Card.Content class="p-0">
    <Calendar type="single" bind:value bind:placeholder fixedWeeks />
  </Card.Content>
  <Card.Footer class="flex-wrap gap-2 px-4 pt-0 pb-4">
    {#each presets as { label, days } (label)}
      <Button
        variant="outlined"
        size="xs"
        onclick={() => {
          value = now.add({ days });
          placeholder = value;
        }}
      >
        {label}
      </Button>
    {/each}
  </Card.Footer>
</Card.Root>
```

## Date and time

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Card from '#lib/components/ui/card/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  let value = $state<DateValue | undefined>(today(getLocalTimeZone()));
</script>

<Card.Root class="w-90 max-w-full gap-0 p-0">
  <Card.Content class="p-0">
    <Calendar type="single" bind:value />
  </Card.Content>
  <Card.Footer class="gap-2 px-4 pt-0 pb-4">
    <Input type="time" label="Start" value="10:30" />
    <Input type="time" label="End" value="12:30" />
  </Card.Footer>
</Card.Root>
```

## Booked dates

Use `isDateUnavailable` for dates that are taken, and `isDateDisabled`, `minValue` or `maxValue` for dates that can never be selected.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';

  const now = today(getLocalTimeZone());
  const booked = [11, 12, 13, 14, 15, 16, 17, 18];

  let value = $state<DateValue | undefined>(now.set({ day: 5 }));
</script>

<Calendar
  type="single"
  bind:value
  minValue={now.set({ day: 3 })}
  isDateUnavailable={(date) => date.month === now.month && booked.includes(date.day)}
/>
```

## Custom days

Use the `day` snippet to add something to the days, and the `--cell-size` variable to make room for it. The days are 8px smaller than their cells.

```svelte run
<script lang="ts">
  import { getLocalTimeZone, isWeekend, today, type DateValue } from '@internationalized/date';
  import { Calendar, Day } from '#lib/components/ui/calendar/index.js';

  let value = $state<DateValue | undefined>(today(getLocalTimeZone()));
</script>

<Calendar type="single" bind:value class="[--cell-size:56px]">
  {#snippet day({ day, outsideMonth })}
    <Day>
      {day.day}
      {#if !outsideMonth}
        <span class="-mt-1">{isWeekend(day, 'en-US') ? '$120' : '$100'}</span>
      {/if}
    </Day>
  {/snippet}
</Calendar>
```
