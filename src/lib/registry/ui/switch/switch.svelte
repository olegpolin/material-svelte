<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import { Switch as SwitchPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { cn, type WithoutChildrenOrChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    checked = $bindable(false),
    icons = false,
    ...restProps
  }: WithoutChildrenOrChild<SwitchPrimitive.RootProps> & {
    /** Shows a check or close icon in the handle. */
    icons?: boolean;
  } = $props();
</script>

<SwitchPrimitive.Root
  bind:ref
  bind:checked
  data-slot="switch"
  class={cn(
    'peer group/switch touch-target inline-flex h-8 w-13 shrink-0 cursor-pointer rounded-full border-2 focus-ring transition-colors effects-fast outline-none disabled:cursor-default',
    checked
      ? 'border-transparent bg-primary disabled:bg-on-surface/12 aria-invalid:bg-error'
      : 'border-outline bg-surface-container-highest disabled:border-on-surface/12 disabled:bg-surface-container-highest/12 aria-invalid:border-error',
    className,
  )}
  {...restProps}
>
  <SwitchPrimitive.Thumb
    data-slot="switch-thumb"
    class={cn(
      // The state layer is a 40px circle around the handle.
      'pointer-events-none absolute top-1/2 flex -translate-1/2 items-center justify-center rounded-full transition-[inset-inline-start,width,height,background-color] spring-fast group-enabled/switch:group-active/switch:size-7 before:absolute before:size-10 before:rounded-full before:bg-current before:opacity-0 before:transition-opacity before:effects-fast group-hover/switch:before:opacity-8 group-focus-visible/switch:before:opacity-10 group-active/switch:before:opacity-10 group-disabled/switch:before:opacity-0 rtl:translate-x-1/2',
      checked
        ? 'start-8.5 size-6 bg-on-primary text-primary group-hover/switch:bg-primary-container group-focus-visible/switch:bg-primary-container group-active/switch:bg-primary-container group-disabled/switch:bg-surface group-aria-invalid/switch:bg-on-error group-aria-invalid/switch:text-error'
        : 'start-3.5 bg-outline text-on-surface group-hover/switch:bg-on-surface-variant group-focus-visible/switch:bg-on-surface-variant group-active/switch:bg-on-surface-variant group-disabled/switch:bg-on-surface/38 group-aria-invalid/switch:bg-error',
      !checked && (icons ? 'size-6' : 'size-4'),
    )}
  >
    {#if icons}
      <Icon
        icon={checked ? checkIcon : closeIcon}
        class={cn(
          'size-4',
          checked
            ? 'text-on-primary-container group-disabled/switch:text-on-surface/38'
            : 'text-surface-container-highest group-disabled/switch:text-surface-container-highest/38',
        )}
      />
    {/if}
  </SwitchPrimitive.Thumb>
</SwitchPrimitive.Root>
