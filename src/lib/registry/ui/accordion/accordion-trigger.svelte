<script lang="ts">
  import keyboardArrowDownIcon from '@material-symbols/svg-600/rounded/keyboard_arrow_down.svg?raw';
  import { Accordion as AccordionPrimitive } from 'bits-ui';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn, type WithoutChild } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    level = 3,
    children,
    ...restProps
  }: WithoutChild<AccordionPrimitive.TriggerProps> & {
    level?: AccordionPrimitive.HeaderProps['level'];
  } = $props();
</script>

<AccordionPrimitive.Header {level} class="flex rounded-[inherit]">
  <AccordionPrimitive.Trigger
    bind:ref
    data-slot="accordion-trigger"
    class={cn(
      'group/accordion-trigger state-layer flex min-h-14 flex-1 cursor-pointer items-center justify-between gap-3 rounded-[inherit] px-4 py-3 text-start type-body-lg text-on-surface focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-secondary disabled:cursor-default disabled:text-on-surface/38',
      className,
    )}
    {@attach ripple}
    {...restProps}
  >
    {@render children?.()}
    <Icon
      icon={keyboardArrowDownIcon}
      data-slot="accordion-trigger-icon"
      class="pointer-events-none -my-2 h-10 w-8 rounded-full px-1.5 py-2.5 transition-[rotate,background-color] spring-fast group-aria-expanded/accordion-trigger:rotate-180 group-aria-expanded/accordion-trigger:bg-surface"
    />
  </AccordionPrimitive.Trigger>
</AccordionPrimitive.Header>
