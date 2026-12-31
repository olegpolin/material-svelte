<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value = $bindable(''),
    placeholder = 'Search',
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLInputAttributes, HTMLInputElement> = $props();
</script>

<!-- The children are placed at the end of the field. -->
<label
  data-slot="app-bar-search"
  class={cn(
    'search col-start-2 flex h-14 min-w-0 cursor-text items-center gap-2 self-center rounded-full bg-surface-container ps-6 pe-2 text-on-surface-variant outline-offset-2 first:ms-2 last:me-2 has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-secondary',
    className,
  )}
>
  <input
    bind:this={ref}
    bind:value
    type="search"
    aria-label={placeholder}
    {placeholder}
    class="min-w-0 flex-1 bg-transparent type-body-lg text-on-surface outline-none placeholder:text-on-surface-variant"
    {...restProps}
  />
  {@render children?.()}
</label>

<style>
  @supports (animation-timeline: scroll()) {
    .search {
      animation: scrolled linear both;
      animation-timeline: scroll();
      animation-range: 0px 8px;
    }
  }

  @keyframes scrolled {
    to {
      background-color: var(--color-surface-container-highest);
    }
  }
</style>
