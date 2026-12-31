<script lang="ts">
  import { Chip } from '#lib/components/ui/chip/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';
  import { Switch } from '#lib/components/ui/switch/index.js';
  import type { Setting } from '../settings.js';

  let { setting = $bindable() }: { setting: Setting } = $props();
</script>

{#snippet text(className?: string)}
  <Item.Content class={className}>
    <Item.Title>{setting.title}</Item.Title>
    {#if setting.description}
      <Item.Description>{setting.description}</Item.Description>
    {/if}
  </Item.Content>
{/snippet}

{#if typeof setting.value === 'boolean'}
  <Item.Root variant="segmented">
    {#snippet child({ props })}
      <label {...props}>
        {@render text()}
        <Item.Actions><Switch bind:checked={setting.value as boolean} icons /></Item.Actions>
      </label>
    {/snippet}
  </Item.Root>
{:else}
  <Item.Root variant="segmented">
    {@render text('min-w-fit')}
    {#if 'icon' in setting}
      {const source = $derived(setting.icon)}
      <Item.Actions><span class="type-label-lg tabular-nums">{setting.value}%</span></Item.Actions>
      <Slider type="single" size="md" bind:value={setting.value} aria-label={setting.title}>
        {#snippet icon()}<Icon icon={source} />{/snippet}
      </Slider>
    {:else if 'options' in setting}
      <Item.Actions role="group" aria-label={setting.title}>
        {#each setting.options as option (option)}
          <Chip
            variant="filter"
            bind:selected={() => setting.value === option, () => (setting.value = option)}
          >
            {option}
          </Chip>
        {/each}
      </Item.Actions>
    {/if}
  </Item.Root>
{/if}
