<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { textFieldVariants, type TextFieldVariant } from '#lib/components/ui/input/index.js';
  import { cn, type WithElementRef } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    variant = 'filled',
    children,
    ...props
  }: WithElementRef<HTMLAttributes<HTMLDivElement>> & {
    variant?: TextFieldVariant;
  } = $props();
</script>

<div
  bind:this={ref}
  data-slot="input-group"
  role="group"
  class={cn(
    textFieldVariants({ variant }),
    'group/input-group relative flex h-14 items-center has-[textarea]:h-auto has-[textarea]:min-h-14 has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col',
    // With a prefix, the label starts before the prefix instead of at the input.
    'has-[>[data-align=inline-start]>[data-slot=input-group-text]]:**:data-[slot=text-field]:static has-[>[data-align=inline-start]>[data-slot=input-group-text]]:has-[>[data-align=inline-start]>svg]:**:data-[slot=text-field-label]:start-14',
    className,
  )}
  {...props}
>
  {@render children?.()}
</div>
