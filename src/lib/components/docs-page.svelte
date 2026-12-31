<script lang="ts" module>
  export { default as pre } from './code-block.svelte';
  export { default as table } from './docs-table.svelte';
</script>

<script lang="ts">
  import arrowBackIcon from '@material-symbols/svg-600/rounded/arrow_back.svg?raw';
  import arrowForwardIcon from '@material-symbols/svg-600/rounded/arrow_forward.svg?raw';
  import arrowOutwardIcon from '@material-symbols/svg-600/rounded/arrow_outward.svg?raw';
  import type { PluginData } from 'mdsvex';
  import type { Snippet } from 'svelte';
  import { page } from '$app/state';
  import DocsToc from '#lib/components/docs-toc.svelte';
  import Seo from '#lib/components/seo.svelte';
  import { siteConfig } from '#lib/config.js';
  import { docsNav } from '#lib/navigation.js';
  import { items } from '../../../registry.json';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  // Wraps every markdown page. The frontmatter is passed as props.
  let {
    title,
    description,
    material,
    doc,
    api,
    plugin_data,
    children,
  }: {
    title: string;
    description: string;
    /** Material Design guidelines. */
    material?: string;
    doc?: string;
    api?: string;
    plugin_data?: PluginData;
    children: Snippet;
  } = $props();

  const pages = docsNav.flatMap((group) => group.items);
  const index = $derived(pages.findIndex(({ href }) => href === page.url.pathname));
  const previous = $derived(pages[index - 1]);
  const next = $derived(pages[index + 1]);
  const source = $derived(
    items.find(({ name }) => page.url.pathname === `/docs/components/${name}`)?.files[0]?.path,
  );
  const headings = $derived(plugin_data?.toc?.headings ?? []);
  const links = $derived(
    [
      { title: 'Material guidelines', href: material },
      { title: 'Docs', href: doc },
      { title: 'API reference', href: api },
      {
        title: 'Source',
        href: source && `${siteConfig.github}/tree/main/${source.replace(/\/[^/]+$/, '')}`,
      },
    ].filter(({ href }) => href),
  );
</script>

<Seo {title} {description} />

<div class="flex">
  <article class="mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-8 px-4 py-8 sm:px-6 lg:py-14">
    <header class="flex flex-col gap-4">
      <h1 class="type-display-sm type-emphasized sm:type-display-md sm:type-emphasized">{title}</h1>
      <p class="type-title-lg text-balance text-on-surface-variant">{description}</p>
      {#if links.length}
        <div class="flex flex-wrap gap-2 pt-2">
          {#each links as link (link.title)}
            <Button href={link.href} target="_blank" rel="noreferrer" variant="tonal" size="xs">
              {link.title}
              <Icon icon={arrowOutwardIcon} data-icon="inline-end" class="size-4" />
            </Button>
          {/each}
        </div>
      {/if}
    </header>
    <div class="typeset">
      {@render children()}
    </div>
    <footer class="flex flex-wrap justify-between gap-2 pt-6">
      {#if previous}
        <Button variant="outlined" href={previous.href}>
          <Icon icon={arrowBackIcon} data-icon="inline-start" />
          {previous.title}
        </Button>
      {/if}
      {#if next}
        <Button variant="tonal" href={next.href} class="ml-auto">
          {next.title}
          <Icon icon={arrowForwardIcon} data-icon="inline-end" />
        </Button>
      {/if}
    </footer>
  </article>
  <aside
    class="sticky top-16 no-scrollbar hidden h-[calc(100svh-4rem)] w-64 overflow-y-auto pt-14 xl:block"
  >
    {#if headings.length}
      <DocsToc {headings} />
    {/if}
  </aside>
</div>
