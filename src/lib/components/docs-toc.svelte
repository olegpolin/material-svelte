<script lang="ts">
  import type { TocHeading } from '@mdsvex/plugin-toc';

  let { headings }: { headings: TocHeading[] } = $props();

  let scrollY = $state(0);

  // The last heading above or in the top fifth of the window, or the last one at the end of the page.
  const active = $derived(
    scrollY > 0
      ? headings.findLast(
          ({ id }) =>
            document.getElementById(id)!.getBoundingClientRect().top < innerHeight / 5 ||
            scrollY + innerHeight >= document.documentElement.scrollHeight - 1,
        )
      : undefined,
  );
</script>

<svelte:window bind:scrollY />

<nav aria-label="On this page" class="flex flex-col px-6 pb-8">
  <p class="px-3 pb-2 type-title-sm">On this page</p>
  {#each headings as heading (heading.id)}
    <a
      href="#{heading.id}"
      class={[
        'state-layer rounded-full px-3 py-1.5 type-body-md focus-ring',
        heading === active ? 'text-primary' : 'text-on-surface-variant',
        heading.depth > 2 && 'ml-3',
      ]}
    >
      {heading.text}
    </a>
  {/each}
</nav>
