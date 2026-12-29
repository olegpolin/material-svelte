<script lang="ts">
  import { Accordion as AccordionPrimitive } from 'bits-ui';
  import { cn, type WithoutChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    ...restProps
  }: WithoutChild<AccordionPrimitive.ContentProps> = $props();
</script>

<AccordionPrimitive.Content
  bind:ref
  data-slot="accordion-content"
  class="overflow-hidden spring-fast data-open:animate-accordion-down data-closed:animate-accordion-up"
  {...restProps}
>
  <div
    class={cn(
      'px-4 pt-1 pb-4 type-body-md text-on-surface-variant [&_a]:underline [&_a]:underline-offset-4 [&_a]:hover:text-primary [&_p:not(:last-child)]:mb-4',
      className,
    )}
  >
    {@render children?.()}
  </div>
</AccordionPrimitive.Content>
