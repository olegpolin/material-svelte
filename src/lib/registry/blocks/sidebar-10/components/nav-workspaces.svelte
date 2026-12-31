<script lang="ts">
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let {
    workspaces,
  }: {
    workspaces: { name: string; icon: string; pages: string[] }[];
  } = $props();
</script>

<Sidebar.Group>
  <Sidebar.GroupLabel>Workspaces</Sidebar.GroupLabel>
  <Sidebar.Menu>
    {#each workspaces as { name, icon, pages } (name)}
      <Collapsible.Root>
        {#snippet child({ props })}
          <Sidebar.MenuItem {...props}>
            <Collapsible.Trigger>
              {#snippet child({ props })}
                <Sidebar.MenuButton size="sm" {...props}>
                  <Icon {icon} />
                  <span class="flex-1">{name}</span>
                  <Icon
                    icon={keyboardArrowDownIcon}
                    class="transition-[rotate] spring-fast in-[[data-state=open]>button]:rotate-180"
                  />
                </Sidebar.MenuButton>
              {/snippet}
            </Collapsible.Trigger>
            <Collapsible.Content>
              <Sidebar.MenuSub>
                {#each pages as page (page)}
                  <Sidebar.MenuSubItem>
                    <Sidebar.MenuSubButton href="##"><span>{page}</span></Sidebar.MenuSubButton>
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
