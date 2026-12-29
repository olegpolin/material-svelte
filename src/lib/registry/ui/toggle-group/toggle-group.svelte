<script lang="ts" module>
  import { getContext, setContext } from 'svelte';
  import type { ToggleVariants } from '#lib/components/ui/toggle/index.js';

  interface ToggleGroupContext extends Omit<ToggleVariants, 'width'> {
    spacing?: number;
    orientation?: 'horizontal' | 'vertical';
  }

  export function setToggleGroupCtx(props: ToggleGroupContext) {
    setContext('toggleGroup', props);
  }

  export function getToggleGroupCtx() {
    return getContext<Required<ToggleGroupContext>>('toggleGroup');
  }
</script>

<script lang="ts">
  import { ToggleGroup as ToggleGroupPrimitive } from 'bits-ui';
  import { pressWidth } from '#lib/components/ui/button-group/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    value = $bindable(),
    class: className,
    variant = 'filled',
    size = 'sm',
    shape = 'round',
    spacing = 0,
    orientation = 'horizontal',
    ...restProps
  }: ToggleGroupPrimitive.RootProps &
    Omit<ToggleVariants, 'width'> & {
      /** Space between the items. They are connected when it is 0. */
      spacing?: number;
      orientation?: 'horizontal' | 'vertical';
    } = $props();

  setToggleGroupCtx({
    get variant() {
      return variant;
    },
    get size() {
      return size;
    },
    get shape() {
      return shape;
    },
    get spacing() {
      return spacing;
    },
    get orientation() {
      return orientation;
    },
  });
</script>

<!--
Discriminated Unions + Destructing (required for bindable) do not
get along, so we shut typescript up by casting `value` to `never`.
-->
<ToggleGroupPrimitive.Root
  bind:value={value as never}
  bind:ref
  {orientation}
  data-slot="toggle-group"
  data-variant={variant}
  data-size={size}
  data-spacing={spacing}
  style={`--gap: ${spacing}`}
  class={cn(
    'group/toggle-group flex w-fit items-center gap-[--spacing(var(--gap))] data-[spacing=0]:gap-0.5 data-vertical:flex-col data-vertical:items-stretch',
    className,
  )}
  {@attach spacing > 0 && orientation === 'horizontal' && pressWidth}
  {...restProps}
/>
