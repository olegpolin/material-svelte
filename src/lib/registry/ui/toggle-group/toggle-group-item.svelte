<script lang="ts">
  import { ToggleGroup as ToggleGroupPrimitive } from 'bits-ui';
  import { type ToggleVariants, toggleVariants } from '#lib/components/ui/toggle/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';
  import { getToggleGroupCtx } from './toggle-group.svelte';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    variant,
    size,
    shape,
    width,
    ...restProps
  }: ToggleGroupPrimitive.ItemProps & ToggleVariants = $props();

  const ctx = getToggleGroupCtx();
  const connected = $derived(ctx.spacing === 0);
  const itemShape = $derived(ctx.shape || shape);
</script>

<ToggleGroupPrimitive.Item
  bind:ref
  data-slot="toggle-group-item"
  data-variant={ctx.variant || variant}
  data-size={ctx.size || size}
  data-width={width}
  data-spacing={ctx.spacing}
  class={cn(
    toggleVariants({
      variant: ctx.variant || variant,
      size: ctx.size || size,
      shape: itemShape,
    }),
    'focus-visible:z-10',
    connected &&
      'min-w-12 grow [--corner-pressed:calc(var(--corner-inner)-4px)] [--corner:var(--corner-inner)] data-[state=on]:[--corner:var(--corner-full)]',
    connected &&
      itemShape === 'round' &&
      'group-data-horizontal/toggle-group:first:rounded-s-(--corner-full) group-data-vertical/toggle-group:first:rounded-t-(--corner-full) group-data-horizontal/toggle-group:last:rounded-e-(--corner-full) group-data-vertical/toggle-group:last:rounded-b-(--corner-full)',
    className,
  )}
  {value}
  {@attach ripple}
  {...restProps}
/>
