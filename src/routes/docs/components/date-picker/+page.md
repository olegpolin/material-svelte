---
title: Date Picker
description: A date picker component with range and presets.
material: https://m3.material.io/components/date-pickers/overview
---

```svelte run
<script lang="ts">
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_today.svg?raw';
  import {
    CalendarDate,
    DateFormatter,
    getLocalTimeZone,
    today,
    type DateValue,
  } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Field from '#lib/components/ui/field/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as InputGroup from '#lib/components/ui/input-group/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  const formatter = new DateFormatter('en-US', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
  const format = (date?: DateValue) =>
    date ? formatter.format(date.toDate(getLocalTimeZone())) : '';

  let field = $state<HTMLElement | null>(null);
  let open = $state(false);
  let value = $state<DateValue | undefined>(today(getLocalTimeZone()));
  let placeholder = $state<DateValue>();
  let text = $derived(format(value));

  function parse() {
    const [month, day, year] = text.split('/').map(Number);
    const date = year > 999 && month && day ? new CalendarDate(year, month, day) : undefined;
    // Dates that do not exist are moved to the nearest one that does.
    if (date?.month === month && date.day === day) placeholder = value = date;
    else if (!text) value = undefined;
  }
</script>

<Field.Field bind:ref={field} class="w-90 max-w-full">
  <InputGroup.Root>
    <InputGroup.Input label="Date" placeholder="MM/DD/YYYY" bind:value={text} onchange={parse} />
    <InputGroup.Addon align="inline-end">
      <Popover.Root bind:open>
        <Popover.Trigger>
          {#snippet child({ props })}
            <InputGroup.Button {...props} size="icon-sm" aria-label="Select date">
              <Icon icon={calendarIcon} />
            </InputGroup.Button>
          {/snippet}
        </Popover.Trigger>
        <Popover.Content
          class="w-auto rounded-lg bg-surface-container-high p-0 shadow-md"
          align="start"
          customAnchor={field}
        >
          <Calendar
            type="single"
            bind:value
            bind:placeholder
            captionLayout="dropdown"
            onValueChange={() => (open = false)}
          />
        </Popover.Content>
      </Popover.Root>
    </InputGroup.Addon>
  </InputGroup.Root>
  <Field.Description>MM/DD/YYYY</Field.Description>
</Field.Field>
```

A date picker is a calendar inside a popover or a dialog. There is no component to install for it: copy an example from this page.

## Installation

Install the components that the examples use: [Calendar](/docs/components/calendar#installation) or [Range Calendar](/docs/components/range-calendar#installation), and [Popover](/docs/components/popover#installation) or [Dialog](/docs/components/dialog#installation).

## Docked

A docked picker opens from a text field, as in the example above. It works best on large screens, for dates that people also like to type.

For dates that are far away, such as a date of birth, let people pick the year from a menu.

```svelte run
<script lang="ts">
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_today.svg?raw';
  import { DateFormatter, getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  const formatter = new DateFormatter('en-US', { dateStyle: 'long' });

  let open = $state(false);
  let value = $state<DateValue>();
</script>

<Popover.Root bind:open>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outlined">
        <Icon icon={calendarIcon} />
        {value ? formatter.format(value.toDate(getLocalTimeZone())) : 'Date of birth'}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-auto rounded-lg bg-surface-container-high p-0 shadow-md">
    <Calendar
      type="single"
      bind:value
      captionLayout="dropdown"
      maxValue={today(getLocalTimeZone())}
      onValueChange={() => (open = false)}
    />
  </Popover.Content>
</Popover.Root>
```

## Modal

A modal picker covers the screen until the choice is confirmed. It works best on small screens.

```svelte run
<script lang="ts">
  import { DateFormatter, getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';

  const formatter = new DateFormatter('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const format = (date?: DateValue) =>
    date ? formatter.format(date.toDate(getLocalTimeZone())) : 'Select date';

  let open = $state(false);
  let value = $state<DateValue | undefined>(today(getLocalTimeZone()));
  let draft = $state<DateValue>();
</script>

<Dialog.Root bind:open onOpenChange={() => (draft = value)}>
  <Dialog.Trigger class={buttonVariants({ variant: 'tonal' })}>{format(value)}</Dialog.Trigger>
  <Dialog.Content class="max-w-90 gap-0 p-0">
    <Dialog.Header class="h-30 shrink-0 justify-between gap-0 border-b px-6 pt-4 pb-3">
      <Dialog.Title class="type-label-lg! text-on-surface-variant">Select date</Dialog.Title>
      <p class="type-headline-lg text-on-surface-variant">{format(draft)}</p>
    </Dialog.Header>
    <Calendar
      type="single"
      bind:value={draft}
      captionLayout="dropdown"
      monthFormat="long"
      class="py-0"
      disableDaysOutsideMonth
    />
    <Dialog.Footer class="px-3 pt-1 pb-3">
      <Dialog.Close class={buttonVariants({ variant: 'text' })}>Cancel</Dialog.Close>
      <Button
        variant="text"
        onclick={() => {
          value = draft;
          open = false;
        }}
      >
        OK
      </Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

## Modal input

Typing is faster for a date that people know. An icon button in the header switches between the calendar and a text field.

```svelte run
<script lang="ts">
  import calendarIcon from '@material-symbols/svg-600/rounded/calendar_today.svg?raw';
  import editIcon from '@material-symbols/svg-600/rounded/edit.svg?raw';
  import {
    DateFormatter,
    getLocalTimeZone,
    parseDate,
    today,
    type DateValue,
  } from '@internationalized/date';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Input } from '#lib/components/ui/input/index.js';

  const formatter = new DateFormatter('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });

  let typing = $state(true);
  let value = $state<DateValue | undefined>(today(getLocalTimeZone()));
</script>

<Dialog.Root>
  <Dialog.Trigger class={buttonVariants({ variant: 'tonal' })}>Enter date</Dialog.Trigger>
  <Dialog.Content class="max-w-90 gap-0 p-0">
    <Dialog.Header
      class="h-30 shrink-0 flex-row flex-wrap content-between items-center gap-0 border-b py-3 ps-6 pe-3"
    >
      <Dialog.Title class="w-full type-label-lg! text-on-surface-variant">Select date</Dialog.Title>
      <p class="flex-1 type-headline-lg text-on-surface-variant">
        {value ? formatter.format(value.toDate(getLocalTimeZone())) : 'Enter date'}
      </p>
      <Button
        variant="text"
        size="icon-sm"
        aria-label={typing ? 'Use the calendar' : 'Type the date'}
        onclick={() => (typing = !typing)}
      >
        <Icon icon={typing ? calendarIcon : editIcon} />
      </Button>
    </Dialog.Header>
    {#if typing}
      <div class="px-6 pt-4">
        <Input
          type="date"
          label="Date"
          bind:value={() => value?.toString(), (v) => (value = v ? parseDate(v) : undefined)}
        />
      </div>
    {:else}
      <Calendar type="single" bind:value class="py-0" />
    {/if}
    <Dialog.Footer class="px-3 pt-4 pb-3">
      <Dialog.Close class={buttonVariants({ variant: 'text' })}>OK</Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

## Range

Use the [Range Calendar](/docs/components/range-calendar) to select a start and an end date.

```svelte run
<script lang="ts">
  import type { DateRange } from 'bits-ui';
  import { DateFormatter, getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Button, buttonVariants } from '#lib/components/ui/button/index.js';
  import * as Dialog from '#lib/components/ui/dialog/index.js';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const formatter = new DateFormatter('en-US', { month: 'short', day: 'numeric' });
  const format = (date: DateValue | undefined, empty: string) =>
    date ? formatter.format(date.toDate(getLocalTimeZone())) : empty;

  const now = today(getLocalTimeZone());

  let open = $state(false);
  let value = $state<DateRange>({ start: now, end: now.add({ days: 4 }) });
  let draft = $state<DateRange>();
</script>

<Dialog.Root bind:open onOpenChange={() => (draft = { ...value })}>
  <Dialog.Trigger class={buttonVariants({ variant: 'tonal' })}>
    {format(value.start, '')} – {format(value.end, '')}
  </Dialog.Trigger>
  <Dialog.Content class="max-w-90 gap-0 p-0">
    <Dialog.Header class="h-32 shrink-0 justify-between gap-0 border-b px-6 pt-4 pb-3">
      <Dialog.Title class="type-label-lg! text-on-surface-variant">Select dates</Dialog.Title>
      <p class="type-title-lg text-on-surface-variant">
        {format(draft?.start, 'Start date')} – {format(draft?.end, 'End date')}
      </p>
    </Dialog.Header>
    <RangeCalendar bind:value={draft} class="py-0" />
    <Dialog.Footer class="px-3 pt-1 pb-3">
      <Dialog.Close class={buttonVariants({ variant: 'text' })}>Cancel</Dialog.Close>
      <Button
        variant="text"
        disabled={!draft?.end}
        onclick={() => {
          if (draft) value = draft;
          open = false;
        }}
      >
        Save
      </Button>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

## Docked range

There is room for two months next to each other on large screens.

```svelte run
<script lang="ts">
  import type { DateRange } from 'bits-ui';
  import calendarIcon from '@material-symbols/svg-600/rounded/date_range.svg?raw';
  import { DateFormatter, getLocalTimeZone, today } from '@internationalized/date';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';
  import { RangeCalendar } from '#lib/components/ui/range-calendar/index.js';

  const formatter = new DateFormatter('en-US', { dateStyle: 'medium' });
  const now = today(getLocalTimeZone());

  let value = $state<DateRange | undefined>({ start: now, end: now.add({ days: 20 }) });
</script>

<Popover.Root>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outlined">
        <Icon icon={calendarIcon} />
        {#if value?.start && value.end}
          {formatter.formatRange(
            value.start.toDate(getLocalTimeZone()),
            value.end.toDate(getLocalTimeZone()),
          )}
        {:else}
          Pick your dates
        {/if}
      </Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content
    class="max-h-(--bits-popover-content-available-height) w-auto max-w-(--bits-popover-content-available-width) overflow-y-auto rounded-lg bg-surface-container-high p-0 shadow-md"
  >
    <RangeCalendar bind:value numberOfMonths={2} disableDaysOutsideMonth />
  </Popover.Content>
</Popover.Root>
```

## Date and time

Put a time field next to the date.

```svelte run
<script lang="ts">
  import { DateFormatter, getLocalTimeZone, today, type DateValue } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import { Input } from '#lib/components/ui/input/index.js';
  import * as Popover from '#lib/components/ui/popover/index.js';

  const formatter = new DateFormatter('en-US', { dateStyle: 'medium' });

  let open = $state(false);
  let value = $state<DateValue | undefined>(today(getLocalTimeZone()));
</script>

<div class="flex w-90 max-w-full gap-2">
  <Popover.Root bind:open>
    <Popover.Trigger>
      {#snippet child({ props })}
        <Input
          {...props}
          type="text"
          label="Date"
          readonly
          value={value ? formatter.format(value.toDate(getLocalTimeZone())) : ''}
          class="flex-1 cursor-pointer *:cursor-pointer"
        />
      {/snippet}
    </Popover.Trigger>
    <Popover.Content
      class="w-auto rounded-lg bg-surface-container-high p-0 shadow-md"
      align="start"
    >
      <Calendar type="single" bind:value onValueChange={() => (open = false)} />
    </Popover.Content>
  </Popover.Root>
  <Input type="time" label="Time" value="10:30" class="flex-1" />
</div>
```
