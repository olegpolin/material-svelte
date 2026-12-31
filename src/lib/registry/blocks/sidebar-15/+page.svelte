<script lang="ts">
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { cookie12Sided } from '#lib/registry/lib/shapes.js';
  import SidebarLeft from './components/sidebar-left.svelte';
  import SidebarRight from './components/sidebar-right.svelte';
</script>

<Sidebar.Provider>
  <SidebarLeft />
  <Sidebar.Inset>
    <AppBar.Root>
      <AppBar.Leading><Sidebar.Trigger /></AppBar.Leading>
      <AppBar.Content>
        <AppBar.Title>Project tracker</AppBar.Title>
      </AppBar.Content>
    </AppBar.Root>
    <article class="mx-auto flex w-full max-w-3xl flex-col gap-4 p-4 pt-2">
      <div class="grid h-48 place-items-center rounded-2xl bg-tertiary-container">
        <div class="size-28 bg-tertiary" style:clip-path={cookie12Sided}></div>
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
  <SidebarRight />
</Sidebar.Provider>
