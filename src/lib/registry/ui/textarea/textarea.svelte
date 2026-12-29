<script lang="ts">
  import type { HTMLTextareaAttributes } from 'svelte/elements';
  import {
    textFieldLabelVariants,
    textFieldVariants,
    type TextFieldVariant,
  } from '#lib/components/ui/input/index.js';
  import { cn, type WithElementRef, type WithoutChildren } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value = $bindable(),
    variant = 'filled',
    label,
    placeholder,
    class: className,
    'data-slot': dataSlot = 'textarea',
    ...restProps
  }: WithoutChildren<WithElementRef<HTMLTextareaAttributes>> & {
    /** Pass `null` for a textarea without a container. */
    variant?: TextFieldVariant | null;
    /** A label inside the field. It floats to the top when the field is focused or filled. */
    label?: string;
  } = $props();
</script>

{#snippet textarea()}
  <textarea
    bind:this={ref}
    data-slot={dataSlot}
    class={cn(
      'field-sizing-content w-full min-w-0 resize-none bg-transparent px-4 outline-none placeholder:text-on-surface-variant disabled:placeholder:text-on-surface/38',
      label
        ? 'placeholder:transition-opacity placeholder:effects-fast not-focus:placeholder:opacity-0'
        : ['flex min-h-14 py-4', variant && textFieldVariants({ variant }), className],
    )}
    placeholder={placeholder ?? (label && ' ')}
    bind:value
    {...restProps}
  ></textarea>
{/snippet}

{#if label}
  <label
    data-slot="text-field"
    class={cn(
      variant && textFieldVariants({ variant }),
      'relative flex min-h-14 cursor-text pt-6 pb-2',
      className,
    )}
  >
    {@render textarea()}
    <span data-slot="text-field-label" class={textFieldLabelVariants()}>{label}</span>
  </label>
{:else}
  {@render textarea()}
{/if}
