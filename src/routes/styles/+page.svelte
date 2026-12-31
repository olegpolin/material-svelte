<script lang="ts">
  import Seo from '#lib/components/seo.svelte';
  import ColorRoles from './color-roles.svelte';
  import Elevation from './elevation.svelte';
  import Motion from './motion.svelte';
  import Shapes from './shapes.svelte';
  import ThemeBuilder from './theme-builder.svelte';
  import TypeScale from './type-scale.svelte';

  const title = 'Styles';
  const description = 'The colors, type, shapes and motion that every component is made of.';

  const sections = [
    {
      title: 'Color',
      description: 'Colors are named after their role. Pick a color above to see them all change.',
      Content: ColorRoles,
    },
    {
      title: 'Typography',
      description:
        'Google Sans Flex in 15 styles. Each one also has an emphasized version, which is bolder and rounder.',
      Content: TypeScale,
    },
    {
      title: 'Shape',
      description: 'Eight corner sizes, and 35 shapes that can morph into each other.',
      Content: Shapes,
    },
    {
      title: 'Motion',
      description:
        'Springs move things. The spatial ones overshoot a little, the effects ones never do.',
      Content: Motion,
    },
    {
      title: 'Elevation',
      description: 'Five levels of shadow. Most surfaces use color instead.',
      Content: Elevation,
    },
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
    <ThemeBuilder />
  </div>
  {#each sections as { title, description, Content } (title)}
    <section id={title.toLowerCase()} class="mx-auto flex w-full max-w-6xl flex-col gap-8">
      <header class="flex flex-col gap-2">
        <h2 class="type-headline-lg type-emphasized">{title}</h2>
        <p class="type-body-lg text-balance text-on-surface-variant">{description}</p>
      </header>
      <Content />
    </section>
  {/each}
</div>
