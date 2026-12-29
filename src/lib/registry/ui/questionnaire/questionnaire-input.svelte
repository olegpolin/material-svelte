<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import { textFieldVariants } from '#lib/components/ui/input/index.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: QuestionnairePrimitive.InputProps = $props();
</script>

<QuestionnairePrimitive.Input
  bind:ref
  data-slot="questionnaire-input"
  class={cn(
    textFieldVariants(),
    'h-14 px-4 placeholder:text-on-surface-variant focus-visible:outline-3 focus-visible:-outline-offset-3 focus-visible:outline-secondary in-data-[slot=questionnaire-choices]:not-first:rounded-t-xs in-data-[slot=questionnaire-choices]:not-last:rounded-b-xs data-filled:bg-secondary-container data-filled:text-on-secondary-container [[data-slot=questionnaire-description]~&]:mt-4 [[data-slot=questionnaire-title]~&]:mt-4',
    className,
  )}
  {...restProps}
/>
