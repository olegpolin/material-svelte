<script lang="ts">
  import { Questionnaire as QuestionnairePrimitive } from '@shadcn-svelte/primitives/questionnaire';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    children,
    class: className,
    ...restProps
  }: QuestionnairePrimitive.ChoiceProps = $props();
</script>

<!-- Shaped like a segmented list item. `--corner` is the shape of a state and wins over the resting shape. -->
<QuestionnairePrimitive.Choice
  bind:ref
  data-slot="questionnaire-choice"
  class={cn(
    'group/questionnaire-choice state-layer flex min-h-14 cursor-pointer items-center gap-4 rounded-t-[var(--corner,var(--top,16px))] rounded-b-[var(--corner,var(--bottom,16px))] bg-surface-container px-4 py-3 text-start text-on-surface transition-[border-radius,background-color,color] spring-fast select-none not-first:[--top:4px] not-last:[--bottom:4px] hover:[--corner:12px] active:[--corner:16px] has-[input:focus-visible]:z-10 has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-2 has-[input:focus-visible]:outline-secondary data-checked:bg-secondary-container data-checked:text-on-secondary-container data-checked:[--corner:16px] data-disabled:pointer-events-none data-disabled:text-on-surface/38',
    className,
  )}
  {@attach ripple}
  {...restProps}
>
  <QuestionnairePrimitive.ChoiceInput
    data-slot="questionnaire-choice-input"
    class="absolute inset-0 z-10 size-full cursor-pointer opacity-0"
  />
  <span
    aria-hidden="true"
    data-slot="questionnaire-choice-indicator"
    class="pointer-events-none relative m-px size-4.5 shrink-0 rounded-[2px] border-2 border-current text-on-surface-variant transition-colors effects group-data-invalid/questionnaire-choice:text-error group-data-[type=radio]/questionnaire-choice:m-0 group-data-[type=radio]/questionnaire-choice:size-5 group-data-[type=radio]/questionnaire-choice:rounded-full group-data-checked/questionnaire-choice:text-primary group-data-[type=checkbox]/questionnaire-choice:group-data-checked/questionnaire-choice:bg-current group-data-disabled/questionnaire-choice:text-on-surface group-data-disabled/questionnaire-choice:opacity-38"
  >
    <span
      class="absolute inset-0.75 scale-0 rounded-full bg-current transition-[scale] spring-fast group-data-[type=checkbox]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:scale-100"
    ></span>
    <svg
      viewBox="0 0 18 18"
      fill="none"
      class="invisible absolute -inset-0.5 stroke-on-primary stroke-2 transition-[stroke-dashoffset] spring [stroke-dashoffset:1.2] group-data-[type=radio]/questionnaire-choice:hidden group-data-checked/questionnaire-choice:visible group-data-checked/questionnaire-choice:[stroke-dashoffset:0]"
    >
      <path
        d="M4.5 9L7.2 11.7L13.5 5.4"
        pathLength="1"
        stroke-linecap="square"
        stroke-dasharray="1 2"
      />
    </svg>
  </span>
  <QuestionnairePrimitive.ChoiceLabel
    data-slot="questionnaire-choice-label"
    class="flex min-w-0 flex-1 flex-col type-body-lg"
  >
    {@render children?.()}
  </QuestionnairePrimitive.ChoiceLabel>
  <QuestionnairePrimitive.ChoiceShortcut
    data-slot="questionnaire-choice-shortcut"
    class="pointer-events-none hidden h-6 min-w-6 shrink-0 items-center justify-center rounded-sm bg-current/8 px-1 type-label-md uppercase group-data-[shortcut]/questionnaire-choice:inline-flex"
  />
</QuestionnairePrimitive.Choice>
