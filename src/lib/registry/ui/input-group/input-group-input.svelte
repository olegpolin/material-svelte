<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { Input } from '#lib/components/ui/input/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    ...props
  }: Omit<ComponentProps<typeof Input>, 'variant'> = $props();
</script>

<Input
  bind:ref
  variant={null}
  data-slot="input-group-control"
  class={cn(
    'flex-1 bg-transparent group-has-[>[data-align=block-end]]/input-group:flex-none group-has-[>[data-align=block-start]]/input-group:flex-none',
    className,
  )}
  bind:value
  {...props as object}
/>
