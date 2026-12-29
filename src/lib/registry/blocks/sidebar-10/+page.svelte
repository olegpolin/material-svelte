<script lang="ts">
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { clover4Leaf } from '#lib/registry/lib/shapes.js';
  import AppSidebar from './components/app-sidebar.svelte';
  import NavActions from './components/nav-actions.svelte';
</script>

<Sidebar.Provider>
  <AppSidebar />
  <Sidebar.Inset>
    <AppBar.Root>
      <AppBar.Leading><Sidebar.Trigger /></AppBar.Leading>
      <AppBar.Content>
        <AppBar.Title>Project tracker</AppBar.Title>
      </AppBar.Content>
      <AppBar.Actions>
        <NavActions />
      </AppBar.Actions>
    </AppBar.Root>
    <article class="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 pt-2">
      <div class="grid h-48 place-items-center rounded-2xl bg-primary-container">
        <div class="size-28 bg-primary" style:clip-path={clover4Leaf}></div>
      </div>
      <h2 class="px-2 pt-4 type-headline-lg type-emphasized">This week</h2>
      <div class="flex flex-col gap-0.5">
        {#each { length: 8 }, index (index)}
          <div
            class="h-16 rounded-xs bg-surface-container-low first:rounded-t-lg last:rounded-b-lg"
          ></div>
        {/each}
      </div>
    </article>
  </Sidebar.Inset>
</Sidebar.Provider>
