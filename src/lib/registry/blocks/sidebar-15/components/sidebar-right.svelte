<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import type { ComponentProps } from 'svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import Calendars from './calendars.svelte';
  import DatePicker from './date-picker.svelte';
  import NavUser from './nav-user.svelte';

  let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();

  const calendars = [
    { name: 'My calendars', items: ['Personal', 'Work', 'Family'] },
    { name: 'Favorites', items: ['Holidays', 'Birthdays'] },
    { name: 'Other', items: ['Travel', 'Reminders', 'Deadlines'] },
  ];
</script>

<Sidebar.Root
  bind:ref
  side="right"
  collapsible="none"
  class="sticky top-0 h-svh w-90 max-xl:hidden"
  {...restProps}
>
  <Sidebar.Header>
    <NavUser user={{ name: 'Ana Costa', email: 'ana@example.com' }} />
  </Sidebar.Header>
  <Sidebar.Content>
    <DatePicker />
    <Calendars {calendars} />
  </Sidebar.Content>
  <Sidebar.Footer>
    <Button variant="tonal" size="md"><Icon icon={addIcon} />New calendar</Button>
  </Sidebar.Footer>
</Sidebar.Root>
