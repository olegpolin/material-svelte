<script lang="ts">
  import * as shapes from '#lib/registry/lib/shapes.js';

  const corners = {
    'rounded-xs': '4',
    'rounded-sm': '8',
    'rounded-md': '12',
    'rounded-lg': '16',
    'rounded-xl': '20',
    'rounded-2xl': '28',
    'rounded-3xl': '32',
    'rounded-4xl': '48',
  };

  const names = Object.keys(shapes) as (keyof typeof shapes)[];
  let selected = $state(names.indexOf('cookie9Sided'));

  // Google's names, such as "9-sided cookie".
  const label = (name: string) =>
    name
      .replace(/^(\D+)(\d+)(\w+)$/, '$2-$3 $1')
      .replace(/\B[A-Z]/g, ' $&')
      .toLowerCase();
</script>

<div class="grid grid-cols-2 gap-4 sm:grid-cols-4">
  {#each Object.entries(corners) as [corner, size] (corner)}
    <div
      class={[
        'flex h-32 flex-col justify-center gap-1 bg-secondary-container px-6 text-on-secondary-container',
        corner,
      ]}
    >
      <span class="type-title-lg">{size}</span>
      <code class="font-mono type-label-md">{corner}</code>
    </div>
  {/each}
</div>
<div
  class="grid items-center gap-8 rounded-4xl bg-surface-container-low p-6 sm:p-10 lg:grid-cols-[18rem_1fr] lg:gap-16"
>
  <figure class="flex flex-col items-center gap-6">
    <div
      class="size-60 bg-primary transition-[clip-path] spring-slow"
      style:clip-path={shapes[names[selected]]}
    ></div>
    <figcaption class="type-title-lg first-letter:uppercase">{label(names[selected])}</figcaption>
  </figure>
  <div class="grid grid-cols-[repeat(auto-fill,minmax(3.5rem,1fr))] gap-2">
    {#each names as name, i (name)}
      <button
        type="button"
        aria-label={label(name)}
        aria-pressed={i === selected}
        class="group state-layer grid aspect-square cursor-pointer place-items-center rounded-lg text-on-surface focus-ring aria-pressed:bg-primary-container"
        onclick={() => (selected = i)}
      >
        <span
          class="size-8 bg-on-surface-variant group-aria-pressed:bg-on-primary-container"
          style:clip-path={shapes[name]}
        ></span>
      </button>
    {/each}
  </div>
</div>
