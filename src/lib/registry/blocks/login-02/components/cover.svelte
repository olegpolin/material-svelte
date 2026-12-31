<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { clover4Leaf, cookie12Sided, pill, sunny } from '#lib/registry/lib/shapes.js';
  import { cn } from '#lib/utils.js';

  let { class: className, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div
  aria-hidden="true"
  class={cn(
    '@container-[size] relative overflow-hidden rounded-3xl bg-primary-container',
    className,
  )}
  {...restProps}
>
  <div
    class="morph absolute top-1/2 left-1/2 size-[78cqmin] -translate-1/2 bg-primary"
    style:--from={cookie12Sided}
    style:--to={sunny}
  ></div>
  <div
    class="absolute right-[8cqmin] bottom-[10cqmin] size-[34cqmin] bg-tertiary-container"
    style:clip-path={clover4Leaf}
  ></div>
  <div
    class="absolute top-[10cqmin] left-[8cqmin] size-[20cqmin] bg-secondary"
    style:clip-path={pill}
  ></div>
</div>

<style>
  .morph {
    clip-path: var(--from);
    animation: morph 6s var(--ease-emphasized) infinite alternate;
  }

  @media (prefers-reduced-motion) {
    .morph {
      animation: none;
    }
  }

  @keyframes morph {
    to {
      clip-path: var(--to);
      rotate: 90deg;
    }
  }
</style>
