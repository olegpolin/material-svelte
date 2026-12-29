<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import SearchForm from './search-form.svelte';
  import VersionSwitcher from './version-switcher.svelte';

  let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();

  const sections = [
    { title: 'Getting started', items: ['Installation', 'Project structure'] },
    {
      title: 'Build your app',
      items: ['Routing', 'Data fetching', 'Rendering', 'Caching', 'Styling', 'Testing'],
    },
    { title: 'API reference', items: ['Components', 'Functions', 'CLI'] },
    { title: 'Architecture', items: ['Accessibility', 'Compiler', 'Supported browsers'] },
  ];

  let active = $state('Data fetching');
</script>

<Sidebar.Root bind:ref {...restProps}>
  <Sidebar.Header>
    <VersionSwitcher versions={['2.1', '2.0', '1.4']} />
    <SearchForm />
  </Sidebar.Header>
  <Sidebar.Content>
    {#each sections as { title, items } (title)}
      <Sidebar.Group>
        <Sidebar.GroupLabel>{title}</Sidebar.GroupLabel>
        <Sidebar.GroupContent>
          <Sidebar.Menu>
            {#each items as item (item)}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton
                  size="sm"
                  isActive={item === active}
                  onclick={() => (active = item)}
                >
                  <span>{item}</span>
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            {/each}
          </Sidebar.Menu>
        </Sidebar.GroupContent>
      </Sidebar.Group>
    {/each}
  </Sidebar.Content>
  <Sidebar.Rail />
</Sidebar.Root>
