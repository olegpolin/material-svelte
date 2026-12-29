<script lang="ts" module>
  import type { HTMLButtonAttributes } from 'svelte/elements';
  import { type VariantProps, tv } from 'tailwind-variants';
  import { cn, type WithElementRef } from '#lib/utils.js';

  export const chipVariants = tv({
    base: "group/chip state-layer focus-ring touch-target inline-flex h-8 shrink-0 cursor-pointer items-center justify-center border type-label-lg whitespace-nowrap transition-[border-radius,padding,box-shadow,background-color,border-color,color] spring-fast outline-none select-none disabled:cursor-default disabled:text-on-surface/38 disabled:shadow-none has-data-[icon=inline-end]:pe-[7px] has-data-[icon=inline-start]:ps-[7px] *:data-[slot=avatar]:size-6 disabled:*:data-[slot=avatar]:opacity-38 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4.5",
    variants: {
      variant: {
        assist:
          'gap-2 rounded-sm px-[15px] text-on-surface not-disabled:*:data-[icon=inline-start]:text-primary',
        filter: 'gap-1 rounded-md px-[15px] text-on-surface-variant not-disabled:active:rounded-sm',
        input:
          'gap-1 rounded-md px-[11px] text-on-surface-variant not-disabled:active:rounded-sm has-data-[slot=avatar]:rounded-lg has-data-[slot=avatar]:ps-[3px]',
        suggestion:
          'gap-2 rounded-sm px-[15px] text-on-surface-variant not-disabled:*:data-[icon=inline-start]:text-primary',
      },
      elevated: {
        true: 'border-transparent bg-surface-container-low shadow-xs hover:shadow-sm disabled:bg-on-surface/12',
        false: 'border-outline-variant disabled:border-on-surface/10',
      },
      // The round corners are half the height instead of `rounded-full`, so that they can morph.
      selected: {
        true: 'rounded-lg border-transparent bg-secondary-container text-on-secondary-container disabled:border-transparent disabled:bg-on-surface/12',
      },
      removable: { true: 'pe-[29px]' },
    },
    compoundVariants: [{ variant: 'filter', selected: true, class: 'ps-[7px]' }],
    defaultVariants: {
      variant: 'assist',
      elevated: false,
    },
  });

  export type ChipVariant = VariantProps<typeof chipVariants>['variant'];
</script>

<script lang="ts">
  import checkIcon from '@material-symbols/svg-600/rounded/check.svg?raw';
  import closeIcon from '@material-symbols/svg-600/rounded/close.svg?raw';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';

  const uid = $props.id();

  let {
    ref = $bindable(null),
    variant = 'assist',
    elevated = false,
    selected = $bindable(),
    onremove,
    onclick,
    onkeydown,
    id = uid,
    disabled,
    class: className,
    children,
    ...restProps
  }: WithElementRef<HTMLButtonAttributes, HTMLButtonElement> & {
    variant?: ChipVariant;
    elevated?: boolean;
    /** Filter chips toggle when pressed. Input chips do as well when this is set. */
    selected?: boolean;
    /** Adds a remove button. Backspace and Delete call it as well. */
    onremove?: () => void;
  } = $props();

  const selectable = $derived(variant === 'filter' || selected !== undefined);
</script>

{#snippet chip()}
  <button
    bind:this={ref}
    {id}
    type="button"
    data-slot="chip"
    data-variant={variant}
    aria-pressed={selectable ? !!selected : undefined}
    class={cn(
      chipVariants({ variant, elevated, selected: !!selected, removable: !!onremove }),
      className,
    )}
    {disabled}
    onclick={(event) => {
      onclick?.(event);
      if (selectable) selected = !selected;
    }}
    onkeydown={(event) => {
      onkeydown?.(event);
      if (onremove && (event.key === 'Backspace' || event.key === 'Delete')) onremove();
    }}
    {@attach ripple}
    {...restProps}
  >
    {#if variant === 'filter'}
      <!-- Takes the place of a leading icon. -->
      <span
        data-slot="chip-check"
        class="-me-1 flex w-0 scale-50 overflow-hidden opacity-0 transition-[width,margin,scale,opacity] spring-fast group-has-data-[icon=inline-start]/chip:transition-none group-aria-pressed/chip:me-0 group-aria-pressed/chip:w-4.5 group-aria-pressed/chip:scale-100 group-aria-pressed/chip:opacity-100 [&~[data-icon=inline-start]]:group-aria-pressed/chip:hidden"
      >
        <Icon icon={checkIcon} />
      </span>
    {/if}
    {@render children?.()}
  </button>
{/snippet}

{#if onremove}
  <span data-slot="chip-group" class="relative inline-flex">
    {@render chip()}
    <button
      id="{uid}-remove"
      type="button"
      aria-label="Remove"
      aria-labelledby="{uid}-remove {id}"
      {disabled}
      class={cn(
        'state-layer absolute end-2 top-1/2 size-4.5 -translate-y-1/2 cursor-pointer rounded-full text-on-surface-variant focus-ring before:-inset-0.75 after:absolute after:-inset-y-3.75 after:-start-1 after:-end-2 focus-visible:outline-offset-0 disabled:cursor-default disabled:text-on-surface/38',
        selected && 'text-on-secondary-container',
      )}
      onclick={onremove}
      {@attach ripple}
    >
      <Icon icon={closeIcon} class="size-4.5" />
    </button>
  </span>
{:else}
  {@render chip()}
{/if}
