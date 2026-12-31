<script lang="ts">
  import { Label } from '#lib/components/ui/label/index.js';
  import { cn } from '#lib/utils.js';
  import type { ComponentProps } from 'svelte';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: ComponentProps<typeof Label> = $props();
</script>

<Label
  bind:ref
  data-slot="field-label"
  class={cn(
    'group/field-label peer/field-label flex w-fit gap-2 group-data-[disabled=true]/field:text-on-surface/38 group-data-vertical/field:type-label-lg',
    // Around a field, the label is a card.
    'has-[>[data-slot=field]]:state-layer has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:cursor-pointer has-[>[data-slot=field]]:flex-col has-[>[data-slot=field]]:rounded-lg has-[>[data-slot=field]]:border has-[>[data-slot=field]]:border-outline-variant has-[>[data-slot=field]]:transition-colors has-[>[data-slot=field]]:effects-fast has-[>[data-slot=field]]:has-data-checked:border-transparent has-[>[data-slot=field]]:has-data-checked:bg-secondary-container has-[>[data-slot=field]]:has-data-checked:text-on-secondary-container has-[>[data-slot=field]]:has-data-disabled:pointer-events-none *:data-[slot=field]:p-4',
    className,
  )}
  {...restProps}
>
  {@render children?.()}
</Label>
