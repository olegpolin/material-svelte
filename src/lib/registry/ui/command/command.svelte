<script lang="ts">
  import { Command as CommandPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  export type CommandRootApi = CommandPrimitive.Root;

  let {
    api = $bindable(null),
    ref = $bindable(null),
    value = $bindable(''),
    // Without this, the page scrolls to the top when a command menu opens in a popover.
    disableInitialScroll = true,
    class: className,
    ...restProps
  }: CommandPrimitive.RootProps & {
    api?: CommandRootApi | null;
  } = $props();
</script>

<CommandPrimitive.Root
  bind:this={api}
  bind:value
  bind:ref
  {disableInitialScroll}
  data-slot="command"
  class={cn('flex size-full flex-col gap-0.5 overflow-hidden text-on-surface', className)}
  {...restProps}
/>
