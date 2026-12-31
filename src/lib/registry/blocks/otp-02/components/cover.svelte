<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { circle, cookie9Sided, pentagon, softBurst } from '#lib/registry/lib/shapes.js';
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
    style:--from={softBurst}
    style:--to={cookie9Sided}
  ></div>
  <div
    class="absolute right-[8cqmin] bottom-[10cqmin] size-[34cqmin] bg-tertiary-container"
    style:clip-path={pentagon}
  ></div>
  <div
    class="absolute top-[10cqmin] left-[8cqmin] size-[20cqmin] bg-secondary"
    style:clip-path={circle}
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
