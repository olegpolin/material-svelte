<script lang="ts">
  import { Avatar as AvatarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    loadingStatus = $bindable('loading'),
    size = 'md',
    class: className,
    ...restProps
  }: AvatarPrimitive.RootProps & {
    size?: 'xs' | 'sm' | 'md' | 'lg';
  } = $props();
</script>

<AvatarPrimitive.Root
  bind:ref
  bind:loadingStatus
  data-slot="avatar"
  data-size={size}
  class={cn(
    'group/avatar relative flex size-10 shrink-0 rounded-full select-none data-[size=lg]:size-14 data-[size=sm]:size-8 data-[size=xs]:size-6',
    className,
  )}
  {...restProps}
/>
