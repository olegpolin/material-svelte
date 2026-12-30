<script lang="ts">
  import { page } from '$app/state';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { docsNav } from '#lib/navigation.js';
  import type { LayoutProps } from './$types';

  let { children }: LayoutProps = $props();
</script>

<div class="flex flex-1 items-start lg:pr-4">
  <nav
    aria-label="Docs"
    class="sticky top-16 no-scrollbar hidden h-[calc(100svh-4rem)] w-68 shrink-0 scroll-fade overflow-y-auto px-3 pb-8 lg:block"
  >
    {#each docsNav as group (group.title)}
      <p class="px-4 pt-5 pb-2 type-title-sm text-primary">{group.title}</p>
      {#each group.items as item (item.href)}
        {const current = $derived(item.href === page.url.pathname)}
        <a
          href={item.href}
          aria-current={current ? 'page' : undefined}
          {@attach ripple}
          {@attach current && ((link) => link.scrollIntoView({ block: 'nearest' }))}
          class="state-layer flex h-10 scroll-my-20 items-center rounded-full px-4 type-label-lg text-on-surface-variant focus-ring -outline-offset-3! aria-[current]:bg-secondary-container aria-[current]:type-emphasized aria-[current]:text-on-secondary-container"
        >
          {item.title}
        </a>
      {/each}
    {/each}
  </nav>
  <div id="main" class="min-w-0 flex-1 rounded-t-3xl bg-surface lg:mb-4 lg:rounded-3xl">
    {@render children()}
  </div>
</div>
