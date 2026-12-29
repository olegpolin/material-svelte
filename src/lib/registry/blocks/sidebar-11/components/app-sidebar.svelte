<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import descriptionIcon from '@material-symbols/svg-600/rounded/description.svg?raw';
  import folderFillIcon from '@material-symbols/svg-600/rounded/folder-fill.svg?raw';
  import type { ComponentProps } from 'svelte';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sidebar from '#lib/components/ui/sidebar/index.js';

  let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Sidebar.Root> = $props();

  /** A file, or a folder with its name first. */
  type Node = string | [string, ...Node[]];

  const changes = [
    { file: 'README.md', state: 'M' },
    { file: 'routes/+page.svelte', state: 'U' },
    { file: 'routes/+layout.svelte', state: 'M' },
  ];

  const tree: Node[] = [
    ['lib', ['components', 'button.svelte', 'card.svelte'], 'utils.ts'],
    ['routes', ['about', '+page.svelte', '+page.ts'], '+layout.svelte', '+page.svelte'],
    ['static', 'favicon.svg', 'robots.txt'],
    '.gitignore',
    'package.json',
    'README.md',
    'vite.config.ts',
  ];

  let active = $state('button.svelte');
</script>

<Sidebar.Root bind:ref {...restProps}>
  <Sidebar.Content>
    <Sidebar.Group>
      <Sidebar.GroupLabel>Changes</Sidebar.GroupLabel>
      <Sidebar.Menu>
        {#each changes as { file, state } (file)}
          <Sidebar.MenuItem>
            <Sidebar.MenuButton size="sm" class="pe-12">
              <Icon icon={descriptionIcon} />
              <span>{file}</span>
            </Sidebar.MenuButton>
            <Sidebar.MenuBadge>{state}</Sidebar.MenuBadge>
          </Sidebar.MenuItem>
        {/each}
      </Sidebar.Menu>
    </Sidebar.Group>
    <Sidebar.Group>
      <Sidebar.GroupLabel>Files</Sidebar.GroupLabel>
      <Sidebar.Menu>
        {#each tree as node (node)}
          {@render item(node)}
        {/each}
      </Sidebar.Menu>
    </Sidebar.Group>
  </Sidebar.Content>
  <Sidebar.Rail />
</Sidebar.Root>

{#snippet item(node: Node)}
  <Sidebar.MenuItem>
    {#if typeof node === 'string'}
      <Sidebar.MenuButton
        size="sm"
        class="ps-10.5"
        isActive={node === active}
        onclick={() => (active = node)}
      >
        <Icon icon={descriptionIcon} />
        <span>{node}</span>
      </Sidebar.MenuButton>
    {:else}
      {const [name, ...children] = $derived(node)}
      <Collapsible.Root open={name === 'lib' || name === 'components'}>
        <Collapsible.Trigger>
          {#snippet child({ props })}
            <Sidebar.MenuButton size="sm" class="gap-1" {...props}>
              <Icon
                icon={chevronRightIcon}
                class="-ms-1 transition-[rotate] spring-fast in-[[data-state=open]>button]:rotate-90 rtl:rotate-180 rtl:in-[[data-state=open]>button]:rotate-90"
              />
              <Icon icon={folderFillIcon} class="me-2" />
              <span>{name}</span>
            </Sidebar.MenuButton>
          {/snippet}
        </Collapsible.Trigger>
        <Collapsible.Content>
          <Sidebar.MenuSub class="ps-4">
            {#each children as child (child)}
              {@render item(child)}
            {/each}
          </Sidebar.MenuSub>
        </Collapsible.Content>
      </Collapsible.Root>
    {/if}
  </Sidebar.MenuItem>
{/snippet}
