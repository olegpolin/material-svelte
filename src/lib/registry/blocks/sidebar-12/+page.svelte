<script lang="ts">
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import AppSidebar from './components/app-sidebar.svelte';

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /** By day of October. */
  const events: Record<number, { title: string; color: string }[]> = {
    2: [{ title: 'Design review', color: 'bg-primary-container text-on-primary-container' }],
    8: [{ title: 'Dentist', color: 'bg-tertiary-container text-on-tertiary-container' }],
    14: [
      { title: 'Launch', color: 'bg-primary text-on-primary' },
      { title: 'Dinner', color: 'bg-tertiary-container text-on-tertiary-container' },
    ],
    20: [{ title: 'Team lunch', color: 'bg-secondary-container text-on-secondary-container' }],
    24: [{ title: 'Lisbon', color: 'bg-tertiary text-on-tertiary' }],
    29: [{ title: 'Planning', color: 'bg-primary-container text-on-primary-container' }],
  };
</script>

<Sidebar.Provider style="--sidebar-width: 22.5rem">
  <AppSidebar />
  <Sidebar.Inset>
    <AppBar.Root>
      <AppBar.Leading><Sidebar.Trigger /></AppBar.Leading>
      <AppBar.Content>
        <AppBar.Title>October 2026</AppBar.Title>
      </AppBar.Content>
    </AppBar.Root>
    <div class="flex flex-1 flex-col gap-1 p-4 pt-2">
      <div class="grid grid-cols-7 gap-1">
        {#each weekdays as weekday (weekday)}
          <div class="py-2 text-center type-label-lg text-on-surface-variant">{weekday}</div>
        {/each}
      </div>
      <div class="grid flex-1 auto-rows-fr grid-cols-7 gap-1">
        <!-- October 2026 starts on a Thursday. -->
        {#each { length: 35 }, index (index)}
          {const day = index - 3}
          <div
            class={[
              'flex min-h-20 min-w-0 flex-col gap-1 rounded-lg p-1.5 sm:p-2',
              day < 1 ? 'bg-surface-container-low/50' : 'bg-surface-container-low',
            ]}
          >
            {#if day > 0}
              <span
                class={[
                  'grid size-8 place-items-center rounded-full type-label-lg',
                  day === 14 && 'bg-primary text-on-primary',
                ]}
              >
                {day}
              </span>
              {#each events[day] ?? [] as { title, color } (title)}
                <span
                  class={[
                    'truncate rounded-sm px-2 py-1 type-label-md max-sm:h-2 max-sm:text-transparent',
                    color,
                  ]}
                >
                  {title}
                </span>
              {/each}
            {/if}
          </div>
        {/each}
      </div>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>
