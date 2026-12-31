<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: QuestionnairePrimitive.TitleProps = $props();
</script>

<QuestionnairePrimitive.Title
  bind:ref
  data-slot="questionnaire-title"
  class={cn('type-title-lg text-pretty text-on-surface', className)}
  {...restProps}
/>
