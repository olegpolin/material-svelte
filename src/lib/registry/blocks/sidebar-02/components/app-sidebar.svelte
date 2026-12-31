<script lang="ts">
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import type { ComponentProps } from 'svelte';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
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
      <Collapsible.Root open={items.includes(active)}>
        {#snippet child({ props })}
          <Sidebar.Group {...props}>
            <Sidebar.GroupLabel class="state-layer w-full cursor-pointer">
              {#snippet child({ props })}
                <Collapsible.Trigger {...props}>
                  {title}
                  <Icon
                    icon={keyboardArrowDownIcon}
                    class="ms-auto transition-[rotate] spring-fast in-[[data-state=open]>button]:rotate-180"
                  />
                </Collapsible.Trigger>
              {/snippet}
            </Sidebar.GroupLabel>
            <Collapsible.Content>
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
            </Collapsible.Content>
          </Sidebar.Group>
        {/snippet}
      </Collapsible.Root>
    {/each}
  </Sidebar.Content>
  <Sidebar.Rail />
</Sidebar.Root>
