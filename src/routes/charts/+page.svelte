<script lang="ts">
  import type { Component } from 'svelte';
  import Seo from '#lib/components/seo.svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import ChartView from './chart-view.svelte';

  const title = 'Charts';
  const description = 'Charts in the colors of your theme, ready to copy into your app.';

  const charts = Object.entries(
    import.meta.glob<Component>('/src/lib/registry/charts/*.svelte', { import: 'default' }),
  ).map(([path, load]) => ({ name: path.split('/').at(-1)!.replace('.svelte', ''), load }));

  const isWide = (name: string) => /^chart-(area|bar|line)-interactive$/.test(name);

  const sections = [
    { type: 'area', title: 'Area', description: 'How a total grows, and what it is made of.' },
    { type: 'bar', title: 'Bar', description: 'Amounts side by side.' },
    { type: 'line', title: 'Line', description: 'How values change over time.' },
    { type: 'pie', title: 'Pie', description: 'Parts of a whole.' },
    { type: 'radar', title: 'Radar', description: 'Several values of the same thing at once.' },
    { type: 'radial', title: 'Radial', description: 'Progress towards a goal, in a circle.' },
    { type: 'tooltip', title: 'Tooltip', description: 'The details, on hover.' },
  ];
</script>

<Seo {title} {description} />

<div
  class="mx-2 flex flex-1 flex-col gap-24 rounded-3xl bg-surface px-4 py-12 sm:px-8 lg:mx-4 lg:px-16 lg:py-20"
>
  <div class="mx-auto flex w-full max-w-6xl flex-col gap-10">
    <header class="flex flex-col gap-4">
      <h1 class="type-display-md type-emphasized lg:text-[5.5rem] lg:leading-24">
        {title}
      </h1>
      <p class="type-title-lg text-balance text-on-surface-variant">{description}</p>
    </header>
    <nav class="flex flex-wrap gap-2" aria-label="Chart types">
      {#each sections as { type, title } (type)}
        <Button variant="tonal" href="#{type}">{title}</Button>
      {/each}
    </nav>
  </div>
  {#each sections as { type, title, description } (type)}
    <section id={type} class="mx-auto flex w-full max-w-6xl scroll-mt-24 flex-col gap-8">
      <header class="flex flex-col gap-2">
        <h2 class="type-headline-lg type-emphasized">{title}</h2>
        <p class="type-body-lg text-balance text-on-surface-variant">{description}</p>
      </header>
      <div class="grid gap-x-4 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
        {#each
          charts.filter(({ name }) => name.startsWith(`chart-${type}-`)) as { name, load } (name)
        }
          <ChartView {name} {load} class={[isWide(name) && 'order-first col-span-full']} />
        {/each}
      </div>
    </section>
  {/each}
</div>
