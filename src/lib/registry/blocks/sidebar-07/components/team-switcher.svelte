<script lang="ts">
  import addIcon from '@material-symbols/svg-600/rounded/add.svg?raw';
  import unfoldMoreIcon from '@material-symbols/svg-600/rounded/unfold_more.svg?raw';
  import * as DropdownMenu from '#lib/components/ui/dropdown-menu/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let { teams }: { teams: { name: string; plan: string; shape: string }[] } = $props();

  // svelte-ignore state_referenced_locally
  let selected = $state(teams[0].name);
  const team = $derived(teams.find(({ name }) => name === selected) ?? teams[0]);
</script>

<Sidebar.Menu>
  <Sidebar.MenuItem>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger>
        {#snippet child({ props })}
          <Sidebar.MenuButton size="lg" {...props}>
            <span
              class="size-8 shrink-0 bg-primary transition-[clip-path] spring"
              style:clip-path={team.shape}
            ></span>
            <span class="grid flex-1">
              <span class="truncate text-on-surface">{team.name}</span>
              <span class="truncate type-body-sm">{team.plan}</span>
            </span>
            <Icon icon={unfoldMoreIcon} class="size-5" />
          </Sidebar.MenuButton>
        {/snippet}
      </DropdownMenu.Trigger>
      <DropdownMenu.Content class="w-(--bits-dropdown-menu-anchor-width) min-w-56">
        <DropdownMenu.RadioGroup bind:value={selected}>
          {#each teams as { name } (name)}
            <DropdownMenu.RadioItem value={name}>{name}</DropdownMenu.RadioItem>
          {/each}
        </DropdownMenu.RadioGroup>
        <DropdownMenu.Group>
          <DropdownMenu.Item><Icon icon={addIcon} />Add team</DropdownMenu.Item>
        </DropdownMenu.Group>
      </DropdownMenu.Content>
    </DropdownMenu.Root>
  </Sidebar.MenuItem>
</Sidebar.Menu>
