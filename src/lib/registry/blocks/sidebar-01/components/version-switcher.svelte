<script lang="ts">
  import unfoldMoreIcon from '@material-symbols/svg-600/rounded/unfold_more.svg?raw';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';
  import { cookie9Sided } from '#lib/registry/lib/shapes.js';

  let { versions }: { versions: string[] } = $props();

  // svelte-ignore state_referenced_locally
  let version = $state(versions[0]);
</script>

<Sidebar.Menu>
  <Sidebar.MenuItem>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Sidebar.MenuButton size="lg" {...props}>
            <span class="size-8 shrink-0 bg-primary" style:clip-path={cookie9Sided}></span>
            <span class="grid flex-1">
              <span class="truncate text-on-surface">Documentation</span>
              <span class="truncate type-body-sm">Version {version}</span>
            </span>
            <Icon icon={unfoldMoreIcon} class="size-5" />
          </Sidebar.MenuButton>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content class="w-(--bits-dropdown-menu-anchor-width)">
        <DropdownMenu.RadioGroup bind:value={version}>
          {#each versions as version (version)}
            <DropdownMenu.RadioItem value={version}>Version {version}</DropdownMenu.RadioItem>
          {/each}
        </DropdownMenu.RadioGroup>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </Sidebar.MenuItem>
</Sidebar.Menu>
