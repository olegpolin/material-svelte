<script lang="ts">
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import { Checkbox } from '#lib/components/ui/checkbox/index.js';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let { calendars }: { calendars: { name: string; items: string[] }[] } = $props();
</script>

{#each calendars as { name, items }, index (name)}
  <Collapsible.Root open={index === 0}>
    {#snippet child({ props })}
      <Sidebar.Group class="py-0" {...props}>
        <Sidebar.GroupLabel class="state-layer w-full cursor-pointer">
          {#snippet child({ props })}
            <Collapsible.Trigger {...props}>
              {name}
              <Icon
                icon={keyboardArrowDownIcon}
                class="ms-auto transition-[rotate] spring-fast in-[[data-state=open]>button]:rotate-180"
              />
            </Collapsible.Trigger>
          {/snippet}
        </Sidebar.GroupLabel>
        <Collapsible.Content>
          <Sidebar.Menu>
            {#each items as item, index (item)}
              <Sidebar.MenuItem>
                <Sidebar.MenuButton>
                  {#snippet child({ props })}
                    <label {...props}>
                      <Checkbox checked={index < 2} />
                      <span>{item}</span>
                    </label>
                  {/snippet}
                </Sidebar.MenuButton>
              </Sidebar.MenuItem>
            {/each}
          </Sidebar.Menu>
        </Collapsible.Content>
      </Sidebar.Group>
    {/snippet}
  </Collapsible.Root>
{/each}
