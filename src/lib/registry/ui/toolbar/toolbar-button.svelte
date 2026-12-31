<script lang="ts">
  import { Toolbar as ToolbarPrimitive } from 'bits-ui';
  import type { ComponentProps } from 'svelte';
  import { Button } from '#lib/components/ui/button/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    variant = 'text',
    size = 'icon-sm',
    disabled,
    class: className,
    ...restProps
  }: ComponentProps<typeof Button> = $props();
</script>

<ToolbarPrimitive.Button {disabled}>
  {#snippet child({ props })}
    <Button
      bind:ref
      {...props}
      data-slot="toolbar-button"
      {variant}
      {size}
      class={cn(variant === 'text' && 'text-inherit', className)}
      {...restProps}
    />
  {/snippet}
</ToolbarPrimitive.Button>
