<script lang="ts">
  import type { Collapsible as CollapsiblePrimitive } from 'bits-ui';
  import * as Collapsible from '#lib/components/ui/collapsible/index.js';
  import { cn, type WithoutChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithoutChild<CollapsiblePrimitive.ContentProps> = $props();
</script>

<Collapsible.Content bind:ref data-slot="trace-collapsible-content" class="min-w-0" {...restProps}>
  <div
    data-slot="trace-collapsible-content-inner"
    class={cn(
      'my-1 ms-2.25 min-w-0 border-s-2 ps-5.25 pe-4 type-body-md wrap-break-word text-on-surface-variant',
      className,
    )}
  >
    {@render children?.()}
  </div>
</Collapsible.Content>
