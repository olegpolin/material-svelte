<script lang="ts" module>
  import { createContext } from 'svelte';
  import type { FabSize } from '#lib/components/ui/fab/index.js';

  export type FabMenuVariant = 'primary' | 'secondary' | 'tertiary';
  export type FabMenuAlign = 'start' | 'center' | 'end';

  export const [getFabMenuCtx, setFabMenuCtx] =
    createContext<() => { variant: FabMenuVariant; size: FabSize; align: FabMenuAlign }>();
</script>

<script lang="ts">
  import { DropdownMenu as DropdownMenuPrimitive } from 'bits-ui';

  let {
    open = $bindable(false),
    variant = 'primary',
    size = 'sm',
    align = 'end',
    ...restProps
  }: DropdownMenuPrimitive.RootProps & {
    variant?: FabMenuVariant;
    size?: FabSize;
    /** Side that the button, while it shrinks, and the items stay aligned to. */
    align?: FabMenuAlign;
  } = $props();

  setFabMenuCtx(() => ({ variant, size, align }));
</script>

<DropdownMenuPrimitive.Root bind:open {...restProps} />
