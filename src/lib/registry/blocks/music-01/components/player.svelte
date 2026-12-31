<script lang="ts">
  import castIcon from '@material-symbols/svg-600/rounded/cast.svg?raw';
  import favoriteFillIcon from '@material-symbols/svg-600/rounded/favorite-fill.svg?raw';
  import favoriteIcon from '@material-symbols/svg-600/rounded/favorite.svg?raw';
  import pauseFillIcon from '@material-symbols/svg-600/rounded/pause-fill.svg?raw';
  import playArrowFillIcon from '@material-symbols/svg-600/rounded/play_arrow-fill.svg?raw';
  import repeatIcon from '@material-symbols/svg-600/rounded/repeat.svg?raw';
  import shuffleIcon from '@material-symbols/svg-600/rounded/shuffle.svg?raw';
  import skipNextFillIcon from '@material-symbols/svg-600/rounded/skip_next-fill.svg?raw';
  import skipPreviousFillIcon from '@material-symbols/svg-600/rounded/skip_previous-fill.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Progress } from '#lib/components/ui/progress/index.js';
  import { Toggle } from '#lib/components/ui/toggle/index.js';
  import * as ToggleGroup from '#lib/components/ui/toggle-group/index.js';
  import { cookie12Sided, square } from '#lib/registry/lib/shapes.js';
  import { formatTime, type Mix } from '../mixes.js';

  let {
    mix,
    index = $bindable(),
    playing = $bindable(),
  }: { mix: Mix; index: number; playing: boolean } = $props();

  const track = $derived(mix.tracks[index]);

  let time = $derived.by(() => {
    void track;
    return 0;
  });
  let modes = $state<string[]>([]);
  let favorites = $state<string[]>([]);

  const favorite = $derived(favorites.includes(track.title));

  function skip(step: number) {
    const { length } = mix.tracks;
    if (modes.includes('shuffle')) step = 1 + Math.floor(Math.random() * (length - 1));
    index = (index + step + length) % length;
  }

  $effect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      if (time < track.seconds) time += 1;
      else if (modes.includes('repeat')) time = 0;
      else skip(1);
    }, 1000);
    return () => clearInterval(timer);
  });
</script>

<!-- The cover is a square that turns into a cookie while the music plays. -->
<div
  class={[
    '@container-size mx-auto grid aspect-square w-full max-w-80 place-items-center transition-[clip-path,background-color,color] spring-slow',
    mix.color,
  ]}
  style:clip-path={playing ? cookie12Sided : square}
>
  <div
    class={[
      'size-[64cqw] animate-[spin_24s_linear_infinite] bg-current transition-[clip-path] spring-slow motion-reduce:animate-none',
      !playing && '[animation-play-state:paused]',
    ]}
    style:clip-path={mix.shape}
  ></div>
</div>

<div class="flex items-center gap-4">
  <div class="min-w-0 flex-1">
    <h1 class="truncate type-headline-md type-emphasized">{track.title}</h1>
    <p class="truncate type-body-lg text-on-surface-variant">{track.artist}</p>
  </div>
  <Toggle
    variant="tonal"
    size="icon-md"
    aria-label="Favorite"
    bind:pressed={
      () => favorite,
      (value) =>
        (favorites = value
          ? [...favorites, track.title]
          : favorites.filter((title) => title !== track.title))
    }
  >
    <Icon icon={favorite ? favoriteFillIcon : favoriteIcon} />
  </Toggle>
</div>

<div class="flex flex-col gap-2">
  <div
    class="relative flex h-4 items-center rounded-full outline-offset-4 outline-secondary has-focus-visible:outline-3"
  >
    <Progress wavy={playing} thick value={time} max={track.seconds} aria-hidden="true" />
    <input
      type="range"
      bind:value={time}
      max={track.seconds}
      aria-label="Position"
      aria-valuetext={formatTime(time)}
      class="absolute inset-x-0 -inset-y-3 cursor-pointer opacity-0"
    />
  </div>
  <div class="flex justify-between type-label-lg text-on-surface-variant tabular-nums">
    <span>{formatTime(time)}</span>
    <span>{formatTime(track.seconds)}</span>
  </div>
</div>

<ButtonGroup.Root variant="connected" class="w-full">
  <Button
    variant="tonal"
    size="icon-lg"
    width="narrow"
    aria-label="Previous"
    onclick={() => (time > 3 ? (time = 0) : skip(-1))}
  >
    <Icon icon={skipPreviousFillIcon} />
  </Button>
  <!-- Round to start, and square while it plays. -->
  <Button
    size="icon-lg"
    aria-label={playing ? 'Pause' : 'Play'}
    class={['w-auto flex-1', playing ? '[--corner-inner:16px]' : '[--corner-inner:48px]']}
    onclick={() => (playing = !playing)}
  >
    <Icon icon={playing ? pauseFillIcon : playArrowFillIcon} class="size-10" />
  </Button>
  <Button variant="tonal" size="icon-lg" width="narrow" aria-label="Next" onclick={() => skip(1)}>
    <Icon icon={skipNextFillIcon} />
  </Button>
</ButtonGroup.Root>

<ToggleGroup.Root
  type="multiple"
  variant="tonal"
  size="icon-sm"
  bind:value={modes}
  class="w-full"
  aria-label="Playback"
>
  <ToggleGroup.Item value="shuffle" aria-label="Shuffle">
    <Icon icon={shuffleIcon} />
  </ToggleGroup.Item>
  <ToggleGroup.Item value="repeat" aria-label="Repeat"><Icon icon={repeatIcon} /></ToggleGroup.Item>
  <ToggleGroup.Item value="cast" aria-label="Cast"><Icon icon={castIcon} /></ToggleGroup.Item>
</ToggleGroup.Root>
