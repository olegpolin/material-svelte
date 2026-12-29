<script lang="ts">
  import playArrowIcon from '@material-symbols/svg-600/rounded/play_arrow-fill.svg?raw';
  import { Button } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';

  const spatial = ['spring-fast', 'spring', 'spring-slow'];
  const effects = ['effects-fast', 'effects', 'effects-slow'];

  let moved = $state(false);
</script>

<div class="flex flex-col items-start gap-6">
  <div class="grid w-full gap-4 md:grid-cols-2">
    <div class="flex flex-col gap-6 rounded-2xl bg-surface-container-low p-6">
      <h3 class="type-title-md">Position, size and shape</h3>
      {#each spatial as spring (spring)}
        <div class="flex flex-col gap-2">
          <code class="font-mono type-label-md text-on-surface-variant">{spring}</code>
          <div
            class={[
              'flex w-[calc(100%-4rem)] transition-transform',
              spring,
              moved && 'translate-x-full',
            ]}
          >
            <div
              class={[
                'size-16 shrink-0 bg-primary transition-[border-radius,rotate]',
                spring,
                moved ? 'rotate-180 rounded-[32px]' : 'rounded-lg',
              ]}
            ></div>
          </div>
        </div>
      {/each}
    </div>
    <div class="flex flex-col gap-6 rounded-2xl bg-surface-container-low p-6">
      <h3 class="type-title-md">Color and opacity</h3>
      {#each effects as spring (spring)}
        <div class="flex flex-col gap-2">
          <code class="font-mono type-label-md text-on-surface-variant">{spring}</code>
          <div
            class={[
              'h-16 rounded-lg transition-colors',
              spring,
              moved ? 'bg-tertiary' : 'bg-tertiary-container',
            ]}
          ></div>
        </div>
      {/each}
    </div>
  </div>
  <Button onclick={() => (moved = !moved)}>
    <Icon icon={playArrowIcon} data-icon="inline-start" />
    Play
  </Button>
</div>
