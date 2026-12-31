<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { arch, clover4Leaf, sunny } from '#lib/registry/lib/shapes.js';
  import { cn } from '#lib/utils.js';

  let { class: className, ...restProps }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div
  aria-hidden="true"
  class={cn(
    '@container-[size] relative overflow-hidden rounded-2xl bg-tertiary-container',
    className,
  )}
  {...restProps}
>
  <div
    class="absolute -top-[12cqmin] -right-[16cqmin] size-[84cqmin] animate-[spin_60s_linear_infinite] bg-tertiary-fixed-dim motion-reduce:animate-none"
    style:clip-path={sunny}
  ></div>
  <div
    class="absolute bottom-[8cqmin] left-[8cqmin] size-[56cqmin] bg-primary-container"
    style:clip-path={clover4Leaf}
  ></div>
  <div
    class="absolute bottom-[12cqmin] left-[50cqmin] size-[28cqmin] bg-primary"
    style:clip-path={arch}
  ></div>
</div>
