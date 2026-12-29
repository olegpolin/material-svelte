<script lang="ts">
  const accents = ['primary', 'secondary', 'tertiary', 'error'];
  const surfaces = ['surface-dim', 'surface', 'surface-bright'];
  const containers = [
    'surface-container-lowest',
    'surface-container-low',
    'surface-container',
    'surface-container-high',
    'surface-container-highest',
  ];
  const content = ['on-surface', 'on-surface-variant', 'outline', 'outline-variant'];

  const name = (role: string) => {
    const words = role.replaceAll('-', ' ');
    return words[0].toUpperCase() + words.slice(1);
  };
</script>

{#snippet swatch(background: string, color: string, className = 'h-16')}
  <div
    class={['flex min-w-0 p-3 type-label-md', className]}
    style:background="var(--{background})"
    style:color="var(--{color})"
  >
    {name(background)}
  </div>
{/snippet}

<div class="flex flex-col gap-4">
  <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
    {#each accents as color (color)}
      <div class="flex flex-col gap-0.5 overflow-hidden rounded-2xl">
        {@render swatch(color, `on-${color}`, 'h-28')}
        {@render swatch(`on-${color}`, color, 'h-12')}
        {@render swatch(`${color}-container`, `on-${color}-container`, 'h-28')}
        {@render swatch(`on-${color}-container`, `${color}-container`, 'h-12')}
      </div>
    {/each}
  </div>
  <div class="grid gap-4 lg:grid-cols-3">
    {#each accents.slice(0, 3) as color (color)}
      <div class="grid grid-cols-2 gap-0.5 overflow-hidden rounded-2xl">
        {@render swatch(`${color}-fixed`, `on-${color}-fixed`)}
        {@render swatch(`${color}-fixed-dim`, `on-${color}-fixed`)}
        {@render swatch(`on-${color}-fixed`, `${color}-fixed`, 'col-span-2')}
        {@render swatch(`on-${color}-fixed-variant`, `${color}-fixed`, 'col-span-2')}
      </div>
    {/each}
  </div>
  <div
    class="flex flex-col gap-0.5 overflow-hidden rounded-2xl ring-1 ring-outline-variant ring-inset"
  >
    <div class="grid gap-0.5 sm:grid-cols-3">
      {#each surfaces as role (role)}
        {@render swatch(role, 'on-surface', 'h-20')}
      {/each}
    </div>
    <div class="grid gap-0.5 sm:grid-cols-5">
      {#each containers as role (role)}
        {@render swatch(role, 'on-surface', 'h-20')}
      {/each}
    </div>
    <div class="grid gap-0.5 sm:grid-cols-4">
      {#each content as role (role)}
        {@render swatch(role, role === 'outline-variant' ? 'on-surface' : 'surface')}
      {/each}
    </div>
    <div class="grid gap-0.5 sm:grid-cols-4">
      {@render swatch('inverse-surface', 'inverse-on-surface')}
      {@render swatch('inverse-on-surface', 'inverse-surface')}
      {@render swatch('inverse-primary', 'on-primary-container')}
      <div class="flex h-16 bg-scrim p-3 type-label-md text-white">Scrim</div>
    </div>
  </div>
</div>
