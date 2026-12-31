<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import removeIcon from '@material-symbols/svg-600/rounded/remove.svg?raw';
  import type { ComponentProps } from 'svelte';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { softBurst } from '#lib/registry/lib/shapes.js';
  import SearchForm from './search-form.svelte';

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
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Sidebar.MenuButton size="lg">
          {#snippet child({ props })}
            <a href="##" {...props}>
              <span class="size-8 shrink-0 bg-primary" style:clip-path={softBurst}></span>
              <span class="grid flex-1">
                <span class="truncate text-on-surface">Documentation</span>
                <span class="truncate type-body-sm">Version 2.1</span>
              </span>
            </a>
          {/snippet}
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
    <SearchForm />
  </Sidebar.Header>
  <Sidebar.Content>
    <Sidebar.Group>
      <Sidebar.Menu>
        {#each sections as { title, items } (title)}
          <Collapsible.Root open={items.includes(active)}>
            {#snippet child({ props })}
              <Sidebar.MenuItem {...props}>
                <Collapsible.Trigger>
                  {#snippet child({ props })}
                    <Sidebar.MenuButton {...props}>
                      <span class="flex-1">{title}</span>
                      <Icon icon={addIcon} class="in-[[data-state=open]>button]:hidden" />
                      <Icon icon={removeIcon} class="in-[[data-state=closed]>button]:hidden" />
                    </Sidebar.MenuButton>
                  {/snippet}
                </Collapsible.Trigger>
                <Collapsible.Content>
                  <Sidebar.MenuSub class="ps-4">
                    {#each items as item (item)}
                      <Sidebar.MenuSubItem>
                        <Sidebar.MenuSubButton isActive={item === active}>
                          {#snippet child({ props })}
                            <button
                              {...props}
                              class={[props.class, 'w-full']}
                              onclick={() => (active = item)}
                            >
                              <span>{item}</span>
                            </button>
                          {/snippet}
                        </Sidebar.MenuSubButton>
                      </Sidebar.MenuSubItem>
                    {/each}
                  </Sidebar.MenuSub>
                </Collapsible.Content>
              </Sidebar.MenuItem>
            {/snippet}
          </Collapsible.Root>
        {/each}
      </Sidebar.Menu>
    </Sidebar.Group>
  </Sidebar.Content>
  <Sidebar.Rail />
</Sidebar.Root>
