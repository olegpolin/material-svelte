<script lang="ts">
  import arrowDropDownIcon from '@material-symbols/svg-600/rounded/arrow_drop_down.svg?raw';
  import { Select as SelectPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import {
    textFieldLabelVariants,
    textFieldVariants,
    type TextFieldVariant,
  } from '#lib/components/ui/input/index.js';
  import { cn, type WithoutChild } from '#lib/utils.js';

  const uid = $props.id();

  let {
    ref = $bindable(null),
    variant = 'filled',
    label,
    class: className,
    children,
    ...restProps
  }: WithoutChild<SelectPrimitive.TriggerProps> & {
    variant?: TextFieldVariant;
    /** A label inside the field. It floats to the top when the menu is open or has a value. */
    label?: string;
  } = $props();
</script>

<SelectPrimitive.Trigger
  bind:ref
  data-slot="select-trigger"
  aria-labelledby={label && `${uid}-label`}
  class={cn(
    textFieldVariants({ variant }),
    'group/select-trigger relative flex h-14 w-fit min-w-28 cursor-pointer items-center gap-4 px-4 text-start whitespace-nowrap focus-ring select-none disabled:cursor-default',
    label
      ? 'data-placeholder:data-closed:[--label-scale:1] data-placeholder:data-closed:[--label-y:16px]'
      : 'not-disabled:data-placeholder:text-on-surface-variant',
    className,
  )}
  {...restProps}
>
  {#if label}
    <span
      id="{uid}-label"
      data-slot="text-field-label"
      class={cn(textFieldLabelVariants(), 'max-w-[calc(100%-4.5rem)]')}
    >
      {label}
    </span>
  {/if}
  <span
    class={cn(
      'flex min-w-0 flex-1 items-center gap-2 *:truncate',
      label &&
        'translate-y-2 transition-opacity effects-fast group-data-placeholder/select-trigger:group-data-closed/select-trigger:opacity-0',
    )}
  >
    {@render children?.()}
  </span>
  <Icon
    icon={arrowDropDownIcon}
    class="shrink-0 transition-[rotate] spring-fast group-not-disabled/select-trigger:text-on-surface-variant group-aria-invalid/select-trigger:text-error group-data-open/select-trigger:rotate-180"
  />
</SelectPrimitive.Trigger>
