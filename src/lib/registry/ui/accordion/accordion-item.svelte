<script lang="ts">
  import { Accordion as AccordionPrimitive } from 'bits-ui';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: AccordionPrimitive.ItemProps = $props();
</script>

<AccordionPrimitive.Item
  bind:ref
  data-slot="accordion-item"
  class={cn(
    'overflow-hidden rounded-xs bg-surface-container transition-[border-radius] spring-fast first:rounded-t-lg last:rounded-b-lg not-data-disabled:hover:rounded-md not-data-disabled:active:rounded-lg has-focus-visible:rounded-lg data-open:rounded-lg',
    className,
  )}
  {...restProps}
/>
