<script lang="ts">
  import { Select as SelectPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import keyboardArrowUpIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_up.svg?raw';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: WithoutChildrenOrChild<SelectPrimitive.ScrollUpButtonProps> = $props();
</script>

<SelectPrimitive.ScrollUpButton
  bind:ref
  data-slot="select-scroll-up-button"
  class={cn(
    'flex h-6 shrink-0 cursor-default items-center justify-center rounded-t-lg bg-surface-container-low text-on-surface-variant',
    className,
  )}
  {...restProps}
>
  <Icon class="size-5" icon={keyboardArrowUpIcon} />
</SelectPrimitive.ScrollUpButton>
