<script lang="ts">
  import type { SVGAttributes } from 'svelte/elements';
  import { cn } from '#lib/utils.js';

  let { class: className, ...restProps }: SVGAttributes<SVGSVGElement> = $props();
</script>

<svg
  viewBox="0 0 24 24"
  width="24"
  height="24"
  fill="none"
  data-slot="spinner"
  role="status"
  aria-label="Loading"
  class={cn('shrink-0', className)}
  {...restProps}
>
  <circle
    cx="12"
    cy="12"
    r="9.5"
    pathLength="100"
    stroke="currentColor"
    stroke-width="2.5"
    stroke-linecap="round"
    stroke-dasharray="10 100"
  />
</svg>

<style>
  svg {
    animation:
      turn 6s linear infinite,
      step 6s cubic-bezier(0.05, 0.7, 0.1, 1) infinite;
  }

  circle {
    animation: length 6s cubic-bezier(0.2, 0, 0, 1) infinite;
  }

  @keyframes turn {
    to {
      transform: rotate(1080deg);
    }
  }

  @keyframes step {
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

  @keyframes length {
    50% {
      stroke-dasharray: 87 100;
    }
  }
</style>
