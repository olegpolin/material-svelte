<script lang="ts">
  import arrowDropDownIcon from '@material-symbols/svg-600/rounded/arrow_drop_down.svg?raw';
  import type { HTMLSelectAttributes } from 'svelte/elements';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import {
    textFieldLabelVariants,
    textFieldVariants,
    type TextFieldVariant,
  } from '#lib/components/ui/input/index.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value = $bindable(),
    variant = 'filled',
    label,
    class: className,
    children,
    ...restProps
  }: Omit<WithElementRef<HTMLSelectAttributes, HTMLSelectElement>, 'size'> & {
    variant?: TextFieldVariant;
    /** A label inside the field. It floats to the top unless the selected option's value is empty. */
    label?: string;
  } = $props();
</script>

<svelte:element
  this={label ? 'label' : 'div'}
  class={cn(
    textFieldVariants({ variant }),
    'group/native-select relative block h-14 w-fit min-w-28',
    className,
  )}
  data-slot="native-select-wrapper"
>
  <select
    bind:value
    bind:this={ref}
    data-slot="native-select"
    class={cn(
      'peer size-full cursor-pointer appearance-none truncate rounded-[inherit] ps-4 pe-14 focus-ring outline-none disabled:cursor-default disabled:opacity-100',
      label && 'pt-6 pb-2 has-[option[value=""]:checked]:text-transparent',
    )}
    {...restProps}
  >
    {@render children?.()}
  </select>
  {#if label}
    <span
      data-slot="text-field-label"
      class={cn(
        textFieldLabelVariants(),
        'max-w-[calc(100%-4.5rem)] peer-has-[option[value=""]:checked]:[--label-scale:1] peer-has-[option[value=""]:checked]:[--label-y:16px]',
      )}
    >
      {label}
    </span>
  {/if}
  <Icon
    icon={arrowDropDownIcon}
    class="pointer-events-none absolute end-4 top-1/2 -translate-y-1/2 peer-enabled:text-on-surface-variant peer-aria-invalid:text-error"
    data-slot="native-select-icon"
  />
</svelte:element>
