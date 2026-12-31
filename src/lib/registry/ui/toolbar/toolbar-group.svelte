<script lang="ts">
  import { Toolbar as ToolbarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    ...restProps
  }: ToolbarPrimitive.GroupProps = $props();
</script>

<!--
Discriminated Unions + Destructing (required for bindable) do not
get along, so we shut typescript up by casting `value` to `never`.
-->
<ToolbarPrimitive.Group
  bind:ref
  bind:value={value as never}
  data-slot="toolbar-group"
  class={cn('flex items-center gap-3 group-data-vertical/toolbar:flex-col', className)}
  {...restProps}
/>
