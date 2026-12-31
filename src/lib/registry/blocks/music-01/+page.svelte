<script lang="ts">
  import equalizerIcon from '@material-symbols/svg-600/rounded/equalizer.svg?raw';
  import * as Carousel from '#lib/components/ui/carousel/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import * as Item from '#lib/components/ui/item/index.js';
  import Player from './components/player.svelte';
  import { formatTime, mixes } from './mixes.js';

  let mix = $state.raw(mixes[0]);
  let index = $state(0);
  let playing = $state(false);
</script>

<div
  class="flex min-h-svh flex-col gap-2 bg-surface p-2 text-on-surface md:h-svh md:flex-row md:overflow-hidden"
>
  <section
    aria-label="Player"
    class="flex shrink-0 flex-col justify-between gap-6 rounded-4xl bg-surface-container p-6 md:w-96 md:overflow-y-auto"
  >
    <Player {mix} bind:index bind:playing />
  </section>

  <main class="flex min-w-0 flex-1 flex-col gap-4 p-2 md:overflow-y-auto md:p-6">
    <h2 class="type-headline-lg type-emphasized">Made for you</h2>
    <Carousel.Root layout="multi-browse" itemWidth={240} aria-label="Mixes">
      <Carousel.Content>
        {#each mixes as item (item.name)}
          <Carousel.Item>
            <button
              type="button"
              class={[
                'state-layer relative grid h-60 w-full cursor-pointer place-items-center rounded-2xl focus-ring outline-none focus-visible:-outline-offset-3',
                item.color,
              ]}
              onclick={() => {
                mix = item;
                index = 0;
                playing = true;
              }}
            >
              <span class="size-32 bg-current" style:clip-path={item.shape}></span>
              <span
                class="absolute start-(--carousel-mask) bottom-0 p-4 type-title-md opacity-(--carousel-progress)"
              >
                {item.name}
              </span>
            </button>
          </Carousel.Item>
        {/each}
      </Carousel.Content>
    </Carousel.Root>

    <h2 class="pt-4 type-title-lg type-emphasized">{mix.name}</h2>
    <Item.Group>
      {#each mix.tracks as { title, artist, seconds }, i (title)}
        <Item.Root
          variant="segmented"
          selected={i === index}
          onclick={() => {
            index = i;
            playing = true;
          }}
        >
          <Item.Media class={['size-12', mix.color]} style="clip-path: {mix.shape}">
            {#if i === index}
              <Icon icon={equalizerIcon} />
            {:else}
              <span class="type-title-md">{i + 1}</span>
            {/if}
          </Item.Media>
          <Item.Content>
            <Item.Title>{title}</Item.Title>
            <Item.Description>{artist}</Item.Description>
          </Item.Content>
          <Item.Actions>
            <span class="type-label-lg tabular-nums">{formatTime(seconds)}</span>
          </Item.Actions>
        </Item.Root>
      {/each}
    </Item.Group>
  </main>
</div>
