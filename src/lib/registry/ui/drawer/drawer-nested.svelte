<script lang="ts">
  import { Drawer as DrawerPrimitive } from 'vaul-svelte';

  let {
    shouldScaleBackground = true,
    autoFocus = true,
    open = $bindable(false),
    activeSnapPoint = $bindable(null),
    ...restProps
  }: DrawerPrimitive.RootProps = $props();
</script>

<DrawerPrimitive.NestedRoot
  {shouldScaleBackground}
  {autoFocus}
  bind:open
  bind:activeSnapPoint
  {...restProps}
/>
