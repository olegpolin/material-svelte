<script lang="ts">
  import type { ComponentProps } from 'svelte';
  import { Separator } from '#lib/components/ui/separator/index.js';

  let { ref = $bindable(null), ...restProps }: ComponentProps<typeof Separator> = $props();
</script>

<Separator
  bind:ref
  data-slot="item-separator"
  orientation="horizontal"
  inset="middle"
  {...restProps}
/>
