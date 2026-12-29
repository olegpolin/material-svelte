<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { Textarea } from '#lib/components/ui/textarea/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    ...props
  }: Omit<ComponentProps<typeof Textarea>, 'variant'> = $props();
</script>

<Textarea
  bind:ref
  variant={null}
  data-slot="input-group-control"
  class={cn('flex-1 bg-transparent', className)}
  bind:value
  {...props}
/>
