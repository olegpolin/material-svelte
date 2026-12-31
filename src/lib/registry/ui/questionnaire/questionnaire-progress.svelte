<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: QuestionnairePrimitive.ProgressProps = $props();
</script>

<QuestionnairePrimitive.Progress
  bind:ref
  data-slot="questionnaire-progress"
  class={cn('w-fit min-w-[14ch] type-label-lg text-on-surface-variant tabular-nums', className)}
  {...restProps}
/>
