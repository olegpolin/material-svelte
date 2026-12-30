<script lang="ts">
  import pauseIcon from '@material-symbols/svg-600/rounded/pause-fill.svg?raw';
  import playIcon from '@material-symbols/svg-600/rounded/play_arrow-fill.svg?raw';
  import skipNextIcon from '@material-symbols/svg-600/rounded/skip_next-fill.svg?raw';
  import skipPreviousIcon from '@material-symbols/svg-600/rounded/skip_previous-fill.svg?raw';
  import { cookie12Sided } from '#lib/registry/lib/shapes.js';
  import { Button } from '#lib/components/ui/button/index.js';
  import * as ButtonGroup from '#lib/components/ui/button-group/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { Slider } from '#lib/components/ui/slider/index.js';

  let playing = $state(true);
</script>

<div
  class="flex flex-col justify-between gap-8 rounded-4xl bg-primary-container p-6 text-on-primary-container sm:col-span-2 lg:p-8 xl:row-span-2"
>
  <div class="flex items-center gap-6">
    <div
      class="size-24 shrink-0 animate-spin bg-primary [animation-duration:12s] motion-reduce:animate-none sm:size-28 lg:size-36"
      style:animation-play-state={playing ? 'running' : 'paused'}
      style:clip-path={cookie12Sided}
    ></div>
    <div class="min-w-0">
      <h2 class="type-headline-md type-emphasized text-balance">Angel on a Satellite</h2>
      <p class="type-body-lg">Magdalena Bay</p>
    </div>
  </div>
  <Slider type="single" value={35} aria-label="Position" />
  <ButtonGroup.Root class="w-full items-center justify-center" aria-label="Playback">
    <Button size="icon-md" variant="elevated" aria-label="Previous">
      <Icon icon={skipPreviousIcon} />
    </Button>
    <Button
      size="icon-lg"
      width="wide"
      class="max-[22rem]:data-[width=wide]:w-24"
      shape={playing ? 'square' : 'round'}
      aria-label={playing ? 'Pause' : 'Play'}
      onclick={() => (playing = !playing)}
    >
      <Icon icon={playing ? pauseIcon : playIcon} />
    </Button>
    <Button size="icon-md" variant="elevated" aria-label="Next">
      <Icon icon={skipNextIcon} />
    </Button>
  </ButtonGroup.Root>
</div>
