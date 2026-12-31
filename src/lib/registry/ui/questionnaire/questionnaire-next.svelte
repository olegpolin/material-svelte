<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import {
    buttonVariants,
    type ButtonSize,
    type ButtonVariant,
  } from '#lib/components/ui/button/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    size = 'sm',
    variant = 'filled',
    ...restProps
  }: QuestionnairePrimitive.NextProps & {
    size?: ButtonSize;
    variant?: ButtonVariant;
  } = $props();
</script>

<QuestionnairePrimitive.Next
  bind:ref
  data-slot="questionnaire-next"
  data-size={size}
  data-variant={variant}
  class={cn(
    buttonVariants({ size, variant }),
    'col-start-3 row-start-1 justify-self-end',
    className,
  )}
  {@attach ripple}
  {...restProps}
/>
