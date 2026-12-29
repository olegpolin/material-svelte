<script lang="ts">
  import { Avatar as AvatarPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: AvatarPrimitive.FallbackProps = $props();
</script>

<AvatarPrimitive.Fallback
  bind:ref
  data-slot="avatar-fallback"
  class={cn(
    'flex size-full items-center justify-center rounded-[inherit] bg-primary-container type-title-md text-on-primary-container group-data-[size=lg]/avatar:type-title-lg group-data-[size=sm]/avatar:type-title-sm group-data-[size=xs]/avatar:type-label-sm',
    className,
  )}
  {...restProps}
/>
