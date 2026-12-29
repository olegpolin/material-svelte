<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import AppSidebar from './components/app-sidebar.svelte';
  import ChartAreaInteractive from './components/chart-area-interactive.svelte';
  import DataTable from './components/data-table.svelte';
  import SectionCards from './components/section-cards.svelte';
  import { projects } from './data.js';
</script>

<Sidebar.Provider>
  <AppSidebar />
  <Sidebar.Inset class="overflow-clip">
    <AppBar.Root>
      <AppBar.Leading><Sidebar.Trigger /></AppBar.Leading>
      <AppBar.Content><AppBar.Title>Dashboard</AppBar.Title></AppBar.Content>
      <AppBar.Actions>
        <Button><Icon icon={addIcon} />New project</Button>
      </AppBar.Actions>
    </AppBar.Root>
    <div class="@container flex flex-col gap-4 p-4 pt-2">
      <SectionCards />
      <ChartAreaInteractive />
      <DataTable data={projects} />
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>
