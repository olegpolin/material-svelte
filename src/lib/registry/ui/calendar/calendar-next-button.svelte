<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import { Calendar as CalendarPrimitive } from 'bits-ui';
  import { buttonVariants, type ButtonVariant } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    children,
    variant = 'text',
    ...restProps
  }: CalendarPrimitive.NextButtonProps & {
    variant?: ButtonVariant;
  } = $props();
</script>

<CalendarPrimitive.NextButton
  bind:ref
  class={cn(buttonVariants({ variant, size: 'icon-sm' }), className)}
  {@attach ripple}
  {...restProps}
>
  {#if children}
    {@render children()}
  {:else}
    <Icon icon={chevronRightIcon} class="rtl:rotate-180" />
  {/if}
</CalendarPrimitive.NextButton>
