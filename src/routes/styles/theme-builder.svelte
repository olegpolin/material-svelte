<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import paletteIcon from '@material-symbols/svg-600/rounded/palette.svg?raw';
  import type { SchemeVariant } from '#lib/color-scheme.js';
  import { Copy } from '#lib/copy.svelte.js';
  import { siteTheme, updateSiteTheme } from '#lib/site-theme.svelte.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import layoutCss from '../layout.css?raw';

  const colors = {
    Purple: '#6750a4',
    Red: '#b33b15',
    Yellow: '#b38c00',
    Green: '#3a7d2c',
    Teal: '#006a6a',
    Blue: '#2f6bcc',
    Pink: '#b0227a',
  };
  const variants: SchemeVariant[] = ['Tonal spot', 'Neutral', 'Vibrant', 'Expressive', 'Fidelity'];
  const contrasts = { Standard: 0, Medium: 0.5, High: 1 };

  const defaultCss = layoutCss.slice(layoutCss.indexOf(':root'), layoutCss.indexOf('@theme'));

  const isCustom = $derived(!Object.values(colors).includes(siteTheme.color));
  const copy = new Copy();
</script>

{#snippet option(label: string, selected: boolean, onclick: () => void)}
  <Button
    variant={selected ? 'filled' : 'tonal'}
    shape={selected ? 'square' : 'round'}
    aria-pressed={selected}
    {onclick}
  >
    {label}
  </Button>
{/snippet}

<div class="grid gap-8 rounded-4xl bg-surface-container p-6 sm:p-10 lg:grid-cols-[1fr_auto]">
  <div class="flex flex-col gap-6">
    <fieldset class="flex flex-wrap gap-2">
      <legend class="mb-3 type-title-md">Color</legend>
      {#each Object.entries(colors) as [name, color] (color)}
        {const selected = $derived(color === siteTheme.color)}
        <button
          type="button"
          aria-label={name}
          aria-pressed={selected}
          style:background={color}
          class={[
            'state-layer grid size-14 cursor-pointer place-items-center text-white focus-ring transition-[border-radius] spring-fast',
            selected ? 'rounded-lg' : 'rounded-[28px]',
          ]}
          onclick={() => updateSiteTheme({ color })}
          {@attach ripple}
        >
          {#if selected}<Icon icon={checkIcon} />{/if}
        </button>
      {/each}
      <label
        class={[
          'state-layer grid size-14 cursor-pointer place-items-center outline-offset-2 outline-secondary transition-[border-radius] spring-fast has-focus-visible:outline-3',
          isCustom
            ? 'rounded-lg bg-primary text-on-primary'
            : 'rounded-[28px] bg-surface-container-highest text-on-surface-variant',
        ]}
      >
        <Icon icon={paletteIcon} />
        <input
          type="color"
          aria-label="Custom color"
          class="absolute inset-0 size-full cursor-pointer opacity-0"
          value={siteTheme.color}
          oninput={(e) => updateSiteTheme({ color: e.currentTarget.value })}
        />
      </label>
    </fieldset>
    <fieldset class="flex flex-wrap gap-2">
      <legend class="mb-3 type-title-md">Style</legend>
      {#each variants as variant (variant)}
        {@render option(variant, variant === siteTheme.variant, () => updateSiteTheme({ variant }))}
      {/each}
    </fieldset>
    <fieldset class="flex flex-wrap gap-2">
      <legend class="mb-3 type-title-md">Contrast</legend>
      {#each Object.entries(contrasts) as [name, contrast] (name)}
        {@render option(name, contrast === siteTheme.contrast, () => updateSiteTheme({ contrast }))}
      {/each}
    </fieldset>
  </div>
  <div class="flex items-end">
    <Button size="md" onclick={() => copy.write(siteTheme.css || defaultCss)}>
      {copy.copied ? 'Copied' : 'Copy CSS'}
    </Button>
  </div>
</div>
