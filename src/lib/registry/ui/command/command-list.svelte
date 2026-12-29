<script lang="ts">
  import { Command as CommandPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: CommandPrimitive.ListProps = $props();
</script>

<CommandPrimitive.List
  bind:ref
  data-slot="command-list"
  class={cn(
    'no-scrollbar max-h-80 scroll-py-1 overflow-x-hidden overflow-y-auto rounded-md bg-surface-container-high p-1 outline-none in-data-[slot=popover-content]:bg-transparent',
    className,
  )}
  {...restProps}
/>
