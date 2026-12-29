<script lang="ts" module>
  import { type VariantProps, tv } from 'tailwind-variants';

  // For an input, select or button, or for an element around one. Read-only and file inputs have no
  // caret, so they show a focus ring instead.
  export const textFieldVariants = tv({
    base: 'peer/text-field w-full min-w-0 rounded-lg bg-(--field) type-body-lg text-on-surface caret-primary transition-[background-color,border-color,color] effects-fast outline-none [--label-color:var(--on-surface-variant)] hover:bg-[color-mix(in_srgb,var(--field),var(--on-surface)_8%)] has-[:placeholder-shown:not(:focus,:autofill)]:[--label-scale:1] has-[:placeholder-shown:not(:focus,:autofill)]:[--label-y:16px] [&:is(:disabled,:has(:is(input,textarea,select):disabled))]:text-on-surface/38 [&:is(:disabled,:has(:is(input,textarea,select):disabled))]:[--label-color:currentColor] [&:is(:is(input,textarea):read-only:focus-visible,:has(:is(input,textarea):read-only:focus-visible))]:[outline:3px_solid_var(--secondary)] [&:is(:is(input,textarea):read-only:focus-visible,:has(:is(input,textarea):read-only:focus-visible))]:outline-offset-2 [&:is([aria-invalid=true],:has([aria-invalid=true]))]:caret-error [&:is([aria-invalid=true],:has([aria-invalid=true]))]:[--label-color:var(--error)]',
    variants: {
      variant: {
        filled:
          '[--field:var(--surface-container)] [&:is(:disabled,:has(:is(input,textarea,select):disabled))]:bg-on-surface/10 [&:is([aria-invalid=true],:has([aria-invalid=true]))]:[--field:var(--error-container)]',
        outlined:
          'border border-outline-variant [--field:transparent] [&:is(:disabled,:has(:is(input,textarea,select):disabled))]:border-on-surface/12 [&:is(:disabled,:has(:is(input,textarea,select):disabled))]:bg-transparent [&:is([aria-invalid=true],:has([aria-invalid=true]))]:border-error',
      },
    },
    defaultVariants: {
      variant: 'filled',
    },
  });

  export const textFieldLabelVariants = tv({
    base: 'pointer-events-none absolute start-4 top-0 max-w-[calc(100%-2rem)] origin-top-left translate-y-(--label-y,7px) scale-(--label-scale,0.75) truncate type-body-lg text-(--label-color) transition-[translate,scale,color] spring-fast rtl:origin-top-right',
  });

  export type TextFieldVariant = VariantProps<typeof textFieldVariants>['variant'];
</script>

<script lang="ts">
  import type { HTMLInputAttributes, HTMLInputTypeAttribute } from 'svelte/elements';
  import { cn, type WithElementRef } from '#lib/utils.js';

  type InputType = Exclude<HTMLInputTypeAttribute, 'file'>;

  type Props = WithElementRef<
    Omit<HTMLInputAttributes, 'type'> &
      ({ type: 'file'; files?: FileList | null } | { type?: InputType; files?: undefined })
  > & {
    /** Pass `null` for an input without a container. */
    variant?: TextFieldVariant | null;
    /** A label inside the field. It floats to the top when the field is focused or filled. */
    label?: string;
  };

  let {
    ref = $bindable(null),
    value = $bindable(),
    type,
    files = $bindable(),
    variant = 'filled',
    label,
    placeholder,
    class: className,
    'data-slot': dataSlot = 'input',
    ...restProps
  }: Props = $props();

  const inputClass = $derived(
    cn(
      'w-full min-w-0 bg-transparent outline-none file:border-0 file:bg-transparent file:p-0 file:text-primary placeholder:text-on-surface-variant autofill:[-webkit-text-fill-color:var(--on-surface)] autofill:[transition:background-color_99999s] disabled:file:text-on-surface/38 disabled:placeholder:text-on-surface/38',
      label
        ? 'h-full px-4 pt-6 pb-2 placeholder:transition-opacity placeholder:effects-fast not-focus:placeholder:opacity-0'
        : [variant && textFieldVariants({ variant }), 'h-14 px-4', className],
    ),
  );
</script>

{#snippet input()}
  {#if type === 'file'}
    <input
      bind:this={ref}
      data-slot={dataSlot}
      class={inputClass}
      type="file"
      bind:files
      bind:value
      {...restProps}
    />
  {:else}
    <input
      bind:this={ref}
      data-slot={dataSlot}
      class={inputClass}
      {type}
      placeholder={placeholder ?? (label && ' ')}
      bind:value
      {...restProps}
    />
  {/if}
{/snippet}

{#if label}
  <label
    data-slot="text-field"
    class={cn(variant && textFieldVariants({ variant }), 'relative block h-14', className)}
  >
    {@render input()}
    <span data-slot="text-field-label" class={textFieldLabelVariants()}>{label}</span>
  </label>
{:else}
  {@render input()}
{/if}
