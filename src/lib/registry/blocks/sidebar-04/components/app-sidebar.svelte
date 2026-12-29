<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { gem } from '#lib/registry/lib/shapes.js';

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

<Sidebar.Root bind:ref variant="floating" {...restProps}>
  <Sidebar.Header>
    <Sidebar.Menu>
      <Sidebar.MenuItem>
        <Sidebar.MenuButton size="lg">
          {#snippet child({ props })}
            <a href="##" {...props}>
              <span class="size-8 shrink-0 bg-primary" style:clip-path={gem}></span>
              <span class="grid flex-1">
                <span class="truncate text-on-surface">Documentation</span>
                <span class="truncate type-body-sm">Version 2.1</span>
              </span>
            </a>
          {/snippet}
        </Sidebar.MenuButton>
      </Sidebar.MenuItem>
    </Sidebar.Menu>
  </Sidebar.Header>
  <Sidebar.Content>
    <Sidebar.Group>
      <Sidebar.Menu class="gap-2">
        {#each sections as { title, items } (title)}
          <Sidebar.MenuItem>
            <Sidebar.MenuButton size="sm" class="text-on-surface">{title}</Sidebar.MenuButton>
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
          </Sidebar.MenuItem>
        {/each}
      </Sidebar.Menu>
    </Sidebar.Group>
  </Sidebar.Content>
</Sidebar.Root>
