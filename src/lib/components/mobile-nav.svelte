<script lang="ts">
  import menuIcon from '@material-symbols/svg-600/rounded/menu.svg?raw';
  import Logo from '#lib/components/logo.svelte';
  import { siteConfig } from '#lib/config.js';
  import { allPages } from '#lib/navigation.js';
  import { page } from '$app/state';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Sheet from '#lib/components/ui/sheet/index.js';

  let open = $state(false);
</script>

<Sheet.Root bind:open>
  <Sheet.Trigger
    class={[buttonVariants({ variant: 'text', size: 'icon-sm' }), 'lg:hidden']}
    aria-label="Open menu"
  >
    <Icon icon={menuIcon} />
  </Sheet.Trigger>
  <Sheet.Content side="left" class="overflow-y-auto">
    <Sheet.Header>
      <Sheet.Title class="flex items-center gap-3"><Logo />{siteConfig.name}</Sheet.Title>
      <Sheet.Description class="sr-only">Pages of this site</Sheet.Description>
    </Sheet.Header>
    <nav aria-label="Main" class="px-3 pb-6">
      {#each allPages as group (group.title)}
        <p class="px-4 pt-5 pb-2 type-title-sm text-primary">{group.title}</p>
        {#each group.items as item (item.href)}
          <a
            href={item.href}
            aria-current={item.href === page.url.pathname ? 'page' : undefined}
            class="state-layer flex h-14 items-center rounded-full px-4 type-label-lg text-on-surface-variant focus-ring -outline-offset-3! aria-[current]:bg-secondary-container aria-[current]:text-on-secondary-container"
            onclick={() => (open = false)}
          >
            {item.title}
          </a>
        {/each}
      {/each}
    </nav>
  </Sheet.Content>
</Sheet.Root>
