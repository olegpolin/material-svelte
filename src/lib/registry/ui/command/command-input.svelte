<script lang="ts">
  import searchIcon from '@material-symbols/svg-600/rounded/search.svg?raw';
  import { Command as CommandPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    value = $bindable(''),
    ...restProps
  }: CommandPrimitive.InputProps = $props();
</script>

<div
  data-slot="command-input-wrapper"
  class="flex h-14 shrink-0 items-center gap-4 rounded-full bg-surface-container-high px-4 in-data-[slot=popover-content]:rounded-none in-data-[slot=popover-content]:border-b in-data-[slot=popover-content]:border-outline in-data-[slot=popover-content]:bg-transparent"
>
  <Icon icon={searchIcon} />
  <CommandPrimitive.Input
    bind:ref
    bind:value
    data-slot="command-input"
    class={cn(
      'h-full min-w-0 flex-1 bg-transparent type-body-lg caret-primary outline-none placeholder:text-on-surface-variant disabled:text-on-surface/38 disabled:placeholder:text-on-surface/38',
      className,
    )}
    {...restProps}
  />
</div>
