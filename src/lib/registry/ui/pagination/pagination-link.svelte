<script lang="ts">
  import { Pagination as PaginationPrimitive } from 'bits-ui';
  import { buttonVariants, type ButtonSize } from '#lib/components/ui/button/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    size = 'icon-sm',
    isActive,
    page,
    children,
    ...restProps
  }: PaginationPrimitive.PageProps & {
    size?: ButtonSize;
    isActive: boolean;
  } = $props();
</script>

{#snippet Fallback()}
  {page.value}
{/snippet}

<PaginationPrimitive.Page
  bind:ref
  {page}
  aria-current={isActive ? 'page' : undefined}
  data-slot="pagination-link"
  data-active={isActive}
  data-size={size}
  class={cn(
    buttonVariants({
      size,
      variant: isActive ? 'tonal' : 'text',
      shape: isActive ? 'square' : 'round',
    }),
    'type-label-lg tabular-nums spring-fast!',
    className,
  )}
  {@attach ripple}
  {...restProps}
>
  {#if children}
    {@render children?.()}
  {:else}
    {@render Fallback()}
  {/if}
</PaginationPrimitive.Page>
