<script lang="ts">
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let { items }: { items: { title: string; icon: string; items: string[] }[] } = $props();

  // svelte-ignore state_referenced_locally
  let active = $state(items[0].items[0]);
</script>

<Sidebar.Group>
  <Sidebar.GroupLabel>Platform</Sidebar.GroupLabel>
  <Sidebar.Menu>
    {#each items as { title, icon, items: subItems } (title)}
      <Collapsible.Root open={subItems.includes(active)}>
        {#snippet child({ props })}
          <Sidebar.MenuItem {...props}>
            <Collapsible.Trigger>
              {#snippet child({ props })}
                <Sidebar.MenuButton {...props} tooltipContent={title}>
                  <Icon {icon} />
                  <span class="flex-1">{title}</span>
                  <Icon
                    icon={keyboardArrowDownIcon}
                    class="transition-[rotate] spring-fast in-[[data-state=open]>button]:rotate-180"
                  />
                </Sidebar.MenuButton>
              {/snippet}
            </Collapsible.Trigger>
            <Collapsible.Content>
              <Sidebar.MenuSub>
                {#each subItems as item (item)}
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
