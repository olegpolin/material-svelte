<script lang="ts">
  import chevronLeftIcon from '@material-symbols/svg-600/rounded/chevron_left.svg?raw';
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
  }: CalendarPrimitive.PrevButtonProps & {
    variant?: ButtonVariant;
  } = $props();
</script>

<CalendarPrimitive.PrevButton
  bind:ref
  class={cn(buttonVariants({ variant, size: 'icon-sm' }), className)}
  {@attach ripple}
  {...restProps}
>
  {#if children}
    {@render children()}
  {:else}
    <Icon icon={chevronLeftIcon} class="rtl:rotate-180" />
  {/if}
</CalendarPrimitive.PrevButton>
