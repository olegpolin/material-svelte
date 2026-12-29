<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLAttributes<HTMLElement>> = $props();
</script>

<nav
  bind:this={ref}
  data-slot="navigation-bar"
  aria-label="Main"
  class={cn('@container w-full bg-surface-container pb-[env(safe-area-inset-bottom)]', className)}
  {...restProps}
>
  <div class="flex h-16 justify-center">
    {@render children?.()}
  </div>
</nav>
