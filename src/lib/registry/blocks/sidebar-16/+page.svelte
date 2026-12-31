<script lang="ts">
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { boom, cookie9Sided, slanted } from '#lib/registry/lib/shapes.js';
  import AppSidebar from './components/app-sidebar.svelte';
  import SiteHeader from './components/site-header.svelte';
</script>

<Sidebar.Provider class="flex-col bg-surface-container" style="--header-height: 4rem">
  <SiteHeader />
  <div class="flex flex-1">
    <AppSidebar />
    <Sidebar.Inset class="mx-2 mb-2 rounded-2xl pt-2 md:ms-0">
      <div class="flex flex-1 flex-col gap-4 p-4 pt-2">
        <div class="grid gap-4 md:grid-cols-3">
          <div class="grid aspect-video place-items-center rounded-2xl bg-primary-container">
            <div class="aspect-square h-3/5 bg-primary" style:clip-path={boom}></div>
          </div>
          <div class="grid aspect-video place-items-center rounded-2xl bg-secondary-container">
            <div class="aspect-square h-3/5 bg-secondary" style:clip-path={cookie9Sided}></div>
          </div>
          <div class="grid aspect-video place-items-center rounded-2xl bg-tertiary-container">
            <div class="aspect-square h-3/5 bg-tertiary" style:clip-path={slanted}></div>
          </div>
        </div>
        <div class="min-h-96 flex-1 rounded-2xl bg-surface-container-low"></div>
      </div>
    </Sidebar.Inset>
  </div>
</Sidebar.Provider>
