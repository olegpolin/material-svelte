<script lang="ts">
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { clover4Leaf, cookie7Sided, triangle } from '#lib/registry/lib/shapes.js';
  import AppSidebar from './components/app-sidebar.svelte';
</script>

<Sidebar.Provider>
  <AppSidebar />
  <Sidebar.Inset class="overflow-clip">
    <AppBar.Root>
      <AppBar.Leading><Sidebar.Trigger /></AppBar.Leading>
      <AppBar.Content>
        <AppBar.Title>Home</AppBar.Title>
      </AppBar.Content>
    </AppBar.Root>
    <div class="flex flex-1 flex-col gap-4 p-4 pt-2">
      <div class="grid gap-4 md:grid-cols-3">
        <div class="grid aspect-video place-items-center rounded-2xl bg-primary-container">
          <div class="aspect-square h-3/5 bg-primary" style:clip-path={cookie7Sided}></div>
        </div>
        <div class="grid aspect-video place-items-center rounded-2xl bg-secondary-container">
          <div class="aspect-square h-3/5 bg-secondary" style:clip-path={triangle}></div>
        </div>
        <div class="grid aspect-video place-items-center rounded-2xl bg-tertiary-container">
          <div class="aspect-square h-3/5 bg-tertiary" style:clip-path={clover4Leaf}></div>
        </div>
      </div>
      <div class="min-h-96 flex-1 rounded-2xl bg-surface-container-low"></div>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>
