<script lang="ts">
  import { Select as SelectPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<SelectPrimitive.ScrollDownButtonProps> = $props();
</script>

<SelectPrimitive.ScrollDownButton
  bind:ref
  data-slot="select-scroll-down-button"
  class={cn(
    'flex h-6 shrink-0 cursor-default items-center justify-center rounded-b-lg bg-surface-container-low text-on-surface-variant',
    className,
  )}
  {...restProps}
>
  <Icon class="size-5" icon={keyboardArrowDownIcon} />
</SelectPrimitive.ScrollDownButton>
