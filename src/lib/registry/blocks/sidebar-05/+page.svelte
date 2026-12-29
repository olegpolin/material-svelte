<script lang="ts">
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { heart, pentagon, softBurst } from '#lib/registry/lib/shapes.js';
  import AppSidebar from './components/app-sidebar.svelte';
</script>

<Sidebar.Provider>
  <AppSidebar />
  <Sidebar.Inset>
    <AppBar.Root>
      <AppBar.Leading><Sidebar.Trigger /></AppBar.Leading>
      <AppBar.Content>
        <Breadcrumb.Root class="-ms-2">
          <Breadcrumb.List class="flex-nowrap">
            <Breadcrumb.Item class="max-md:hidden">
              <Breadcrumb.Link href="##">Build your app</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Separator class="max-md:hidden" />
            <Breadcrumb.Item><Breadcrumb.Page>Data fetching</Breadcrumb.Page></Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>
      </AppBar.Content>
    </AppBar.Root>
    <div class="flex flex-1 flex-col gap-4 p-4 pt-2">
      <div class="grid gap-4 md:grid-cols-3">
        <div class="grid aspect-video place-items-center rounded-2xl bg-primary-container">
          <div class="aspect-square h-3/5 bg-primary" style:clip-path={softBurst}></div>
        </div>
        <div class="grid aspect-video place-items-center rounded-2xl bg-secondary-container">
          <div class="aspect-square h-3/5 bg-secondary" style:clip-path={pentagon}></div>
        </div>
        <div class="grid aspect-video place-items-center rounded-2xl bg-tertiary-container">
          <div class="aspect-square h-3/5 bg-tertiary" style:clip-path={heart}></div>
        </div>
      </div>
      <div class="min-h-96 flex-1 rounded-2xl bg-surface-container-low"></div>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>
