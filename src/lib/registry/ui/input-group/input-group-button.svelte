<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { Button } from '#lib/components/ui/button/index.js';

  let {
    ref = $bindable(null),
    children,
    type = 'button',
    variant = 'text',
    size = 'sm',
    ...restProps
  }: Omit<ComponentProps<typeof Button>, 'href' | 'size'> & {
    size?: 'xs' | 'sm' | 'icon-xs' | 'icon-sm';
  } = $props();
</script>

<Button bind:ref {type} data-size={size} {variant} {size} {...restProps}>
  {@render children?.()}
</Button>
