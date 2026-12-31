<script lang="ts">
  import { CalendarDate } from '@internationalized/date';
  import { Calendar } from '#lib/components/ui/calendar/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let value = $state(new CalendarDate(2026, 10, 14));
</script>

<Sidebar.Group class="px-0">
  <Calendar type="single" bind:value class="mx-auto bg-transparent" />
</Sidebar.Group>
