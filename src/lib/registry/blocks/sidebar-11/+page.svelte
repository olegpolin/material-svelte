<script lang="ts">
  import * as AppBar from '#lib/components/ui/app-bar/index.js';
  import * as Breadcrumb from '#lib/components/ui/breadcrumb/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import AppSidebar from './components/app-sidebar.svelte';

  /** Indent and width of the lines, in characters. */
  const lines = [
    [0, 18],
    [2, 44],
    [2, 38],
    [2, 30],
    [0, 0],
    [2, 24],
    [4, 28],
    [4, 16],
    [4, 34],
    [2, 10],
    [0, 9],
    [0, 0],
    [0, 8],
    [2, 22],
    [2, 40],
    [2, 18],
    [0, 1],
    [2, 28],
    [0, 9],
  ];
  const colors = ['bg-primary', 'bg-tertiary', 'bg-secondary', 'bg-outline-variant'];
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
              <Breadcrumb.Link href="##">components</Breadcrumb.Link>
            </Breadcrumb.Item>
            <Breadcrumb.Separator class="max-md:hidden" />
            <Breadcrumb.Item><Breadcrumb.Page>button.svelte</Breadcrumb.Page></Breadcrumb.Item>
          </Breadcrumb.List>
        </Breadcrumb.Root>
      </AppBar.Content>
    </AppBar.Root>
    <div class="flex flex-1 flex-col p-4 pt-2">
      <div
        class="flex flex-1 flex-col gap-4 overflow-hidden rounded-2xl bg-surface-container-low p-6"
      >
        {#each lines as [indent, width], index (index)}
          <div
            class={['h-3 shrink-0 rounded-full', colors[(index * 3) % colors.length]]}
            style:width="{width}ch"
            style:margin-inline-start="{indent}ch"
          ></div>
        {/each}
      </div>
    </div>
  </Sidebar.Inset>
</Sidebar.Provider>
