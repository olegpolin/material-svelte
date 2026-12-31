<script lang="ts" module>
  export type ProgressVariant = 'linear' | 'circular';

  const LINE_LENGTH = 4000;

  /** A horizontal wave, long enough for any screen. It starts one wave before `x`. */
  function linePath(x: number, y: number, wavelength: number, amplitude: number) {
    const half = wavelength / 2;
    const rest = `t${half} 0`.repeat(LINE_LENGTH / half - 1);
    return `M${x - wavelength} ${y}q${half / 2} ${amplitude * 2} ${half} 0${rest}`;
  }

  /** A circle from 12 o'clock, with waves that go inward. */
  function ringPath(center: number, radius: number, waves: number, amplitude: number) {
    const step = Math.PI / waves;
    const handle = (4 / 3) * Math.tan(step / 4);
    const point = (index: number, turn = 0) => {
      const r = radius - (index % 2) * amplitude * 2;
      const [x, y] = [Math.sin(index * step) * r, -Math.cos(index * step) * r];
      return `${(center + x - y * turn).toFixed(2)} ${(center + y + x * turn).toFixed(2)}`;
    };
    let path = `M${point(0)}`;
    for (let i = 0; i < waves * 2; i++) {
      path += `C${point(i, handle)} ${point(i + 1, -handle)} ${point(i + 1)}`;
    }
    return `${path}Z`;
  }
</script>

<script lang="ts">
  import { Progress as ProgressPrimitive } from 'bits-ui';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    style,
    variant = 'linear',
    wavy = false,
    thick = false,
    max = 100,
    value,
    ...restProps
  }: WithoutChildrenOrChild<ProgressPrimitive.RootProps> & {
    variant?: ProgressVariant;
    /** Draw the active part as a moving wave. */
    wavy?: boolean;
    /** Use 8px lines instead of 4px. */
    thick?: boolean;
  } = $props();

  const indeterminate = $derived(value == null);
  const progress = $derived(Math.min(Math.max((value ?? 0) / max, 0), 1));
  const stroke = $derived(thick ? 8 : 4);
  // The wave is flat near both ends.
  const waving = $derived(wavy && (indeterminate || (progress > 0.1 && progress < 0.95)));

  const height = $derived(stroke + (wavy ? 6 : 0));
  const size = $derived((wavy ? 48 : 40) + (thick ? 4 : 0));
  const radius = $derived((size - stroke) / 2);
  const circumference = $derived(2 * Math.PI * radius);
  const waves = $derived(Math.max(5, Math.round(circumference / 15)));

  const wavelength = $derived(
    variant === 'circular' ? circumference / waves : indeterminate ? 20 : 40,
  );
  const path = $derived(
    variant === 'circular'
      ? ringPath(size / 2, radius, waves, waving ? 1.27 : 0)
      : linePath(stroke / 2, height / 2, wavelength, waving ? 3 : 0),
  );
</script>

{#snippet indicator(line?: string)}
  <path
    data-slot="progress-indicator"
    class={['indicator fill-none stroke-primary', line, { wavy, waving }]}
    d={path}
    style:d={wavy ? `path('${path}')` : undefined}
    pathLength={variant === 'circular' ? circumference : LINE_LENGTH}
  />
{/snippet}

{#snippet track(segment?: string)}
  <div data-slot="progress-track" class={['track bg-secondary-container', segment]}>
    {#if !indeterminate}
      <div data-slot="progress-stop" class="stop bg-primary"></div>
    {/if}
  </div>
{/snippet}

<ProgressPrimitive.Root
  bind:ref
  data-slot="progress"
  data-variant={variant}
  class={cn(variant === 'linear' ? 'w-full rtl:-scale-x-100' : 'shrink-0', className)}
  style="{variant === 'circular' ? `width:${size}px;` : ''}{style ?? ''}"
  value={value ?? null}
  {max}
  {...restProps}
>
  <div
    class={[variant, { indeterminate, wavy }]}
    style:--progress-to={indeterminate ? undefined : progress}
    style:--stroke={stroke}
    style:--wavelength={wavelength}
    style:--length={circumference}
    style:height={variant === 'linear' ? `${height}px` : undefined}
  >
    {#if variant === 'circular'}
      <svg viewBox="0 0 {size} {size}" class="block w-full" aria-hidden="true">
        <circle
          data-slot="progress-track"
          class="fill-none stroke-secondary-container ring"
          cx={size / 2}
          cy={size / 2}
          r={radius}
        />
        {@render indicator()}
      </svg>
    {:else}
      {#if indeterminate}
        {@render track('before')}
        {@render track('between')}
        {@render track('after')}
      {:else}
        {@render track()}
      {/if}
      <svg class="absolute inset-0 size-full" aria-hidden="true">
        {#if indeterminate}
          {@render indicator('first')}
          {@render indicator('second')}
        {:else}
          {@render indicator()}
        {/if}
      </svg>
    {/if}
  </div>
</ProgressPrimitive.Root>

<style>
  /* The start and the end of the active part, from 0 to 1. */
  @property --progress-from {
    syntax: '<number>';
    inherits: true;
    initial-value: 0;
  }
  @property --progress-to {
    syntax: '<number>';
    inherits: true;
    initial-value: 0;
  }
  @property --progress-from-2 {
    syntax: '<number>';
    inherits: true;
    initial-value: 0;
  }
  @property --progress-to-2 {
    syntax: '<number>';
    inherits: true;
    initial-value: 0;
  }

  .linear,
  .circular {
    --gap: 4;
    transition: --progress-to 1s var(--ease-effects);

    &.wavy {
      transition: --progress-to 500ms linear;
    }
  }

  .linear {
    position: relative;
    container-type: inline-size;
  }

  .indicator,
  .ring {
    stroke-width: calc(var(--stroke) * 1px);
    stroke-linecap: round;
  }

  .indicator {
    --start: 0px;
    stroke-dashoffset: calc(var(--start) * -1);

    &.wavy {
      transition: d 500ms cubic-bezier(0.3, 0, 0.8, 0.15);
    }

    &.waving {
      transition-timing-function: cubic-bezier(0.2, 0, 0, 1);
    }
  }

  .linear .indicator {
    --head: var(--progress-to);
    --tail: var(--progress-from);
    --cap: calc(var(--stroke) * 1px);
    /* The path starts one wave before the edge. */
    --start: calc(min(var(--tail) * 100cqw, 100cqw - var(--cap)) + var(--wavelength) * 1px);
    stroke-dasharray: max(0px, (var(--head) - var(--tail)) * 100cqw - var(--cap)) 9999px;
    /* A line shorter than its caps is a smaller dot. */
    stroke-width: min((var(--head) - var(--tail)) * 100cqw, var(--cap));

    &.second {
      --head: var(--progress-to-2);
      --tail: var(--progress-from-2);
    }

    &.waving {
      animation: line-wave 1s linear infinite;
    }
  }

  .track {
    --left: var(--progress-to);
    --right: 1;
    position: absolute;
    inset-block: calc(50% - var(--stroke) * 0.5px);
    left: calc(var(--left) * 100% + min(var(--left) * 100%, var(--gap) * 1px));
    right: calc((1 - var(--right)) * 100% + min((1 - var(--right)) * 100%, var(--gap) * 1px));
    overflow: hidden;
    border-radius: calc(var(--stroke) * 0.5px);

    &.before {
      --left: 0;
      --right: var(--progress-from-2);
    }

    &.between {
      --left: var(--progress-to-2);
      --right: var(--progress-from);
    }
  }

  .stop {
    position: absolute;
    top: calc(50% - 2px);
    right: calc((var(--stroke) - 4) * 0.5px);
    width: 4px;
    height: 4px;
    border-radius: 2px;
  }

  .circular .indicator {
    transform-origin: center;
    stroke-dasharray: calc(var(--progress-to) * var(--length) * 1px)
      calc((1 - var(--progress-to)) * var(--length) * 1px);
    opacity: calc(var(--progress-to) * 1000);

    &.waving {
      animation: ring-wave 1s linear infinite;
    }
  }

  .ring {
    --active: calc(var(--progress-to) * var(--length));
    --space: min(var(--active), var(--gap) + var(--stroke));
    --rest: calc(var(--length) - var(--active) - 2 * var(--space));
    rotate: -90deg;
    transform-origin: center;
    stroke-dasharray: calc(max(0, var(--rest)) * 1px) calc(var(--length) * 1px);
    stroke-dashoffset: calc((var(--active) + var(--space)) * -1px);
    opacity: var(--rest);
  }

  .linear.indeterminate {
    animation:
      line-to 1750ms infinite,
      line-from 1750ms infinite,
      line-to-2 1750ms infinite,
      line-from-2 1750ms infinite;
  }

  .circular.indeterminate {
    animation: ring-length 6s cubic-bezier(0.2, 0, 0, 1) infinite;

    & svg {
      animation:
        ring-turn 6s linear infinite,
        ring-step 6s cubic-bezier(0.05, 0.7, 0.1, 1) infinite;
    }
  }

  /* The wave moves by one wave each second, while the dash stays in place. */
  @keyframes line-wave {
    to {
      transform: translateX(calc(var(--wavelength) * 1px));
      stroke-dashoffset: calc(var(--start) * -1 + var(--wavelength) * 1px);
    }
  }

  @keyframes ring-wave {
    to {
      transform: rotate(calc(var(--wavelength) / var(--length) * 1turn));
      stroke-dashoffset: calc(var(--wavelength) * 1px);
    }
  }

  @keyframes line-to {
    0% {
      --progress-to: 0;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    57.143%,
    100% {
      --progress-to: 1;
    }
  }

  @keyframes line-from {
    0%,
    14.286% {
      --progress-from: 0;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    71.429%,
    100% {
      --progress-from: 1;
    }
  }

  @keyframes line-to-2 {
    0%,
    37.143% {
      --progress-to-2: 0;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    85.714%,
    100% {
      --progress-to-2: 1;
    }
  }

  @keyframes line-from-2 {
    0%,
    51.429% {
      --progress-from-2: 0;
      animation-timing-function: cubic-bezier(0.3, 0, 0.8, 0.15);
    }
    100% {
      --progress-from-2: 1;
    }
  }

  @keyframes ring-length {
    0%,
    100% {
      --progress-to: 0.1;
    }
    50% {
      --progress-to: 0.87;
    }
  }

  @keyframes ring-turn {
    to {
      transform: rotate(1080deg);
    }
  }

  @keyframes ring-step {
    0% {
      rotate: 0deg;
    }
    5%,
    25% {
      rotate: 90deg;
    }
    30%,
    50% {
      rotate: 180deg;
    }
    55%,
    75% {
      rotate: 270deg;
    }
    80%,
    100% {
      rotate: 360deg;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .linear,
    .circular,
    .indicator {
      transition: none !important;
    }

    .indicator {
      animation: none !important;
    }
  }
</style>
