<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import { Command as CommandPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';
  import { commandItem } from './command.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: CommandPrimitive.ItemProps = $props();
</script>

<CommandPrimitive.Item
  bind:ref
  data-slot="command-item"
  class={cn(commandItem, className)}
  {@attach ripple}
  {...restProps}
>
  <Icon icon={checkIcon} class="hidden group-data-checked/command-item:block" />
  {@render children?.()}
</CommandPrimitive.Item>
