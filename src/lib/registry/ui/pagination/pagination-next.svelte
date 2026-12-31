<script lang="ts">
  import chevronRightIcon from '@material-symbols/svg-600/rounded/chevron_right.svg?raw';
  import { Pagination as PaginationPrimitive } from 'bits-ui';
  import { buttonVariants } from '#lib/components/ui/button/index.js';
  import { Icon } from '#lib/components/ui/icon/index.js';
  import { ripple } from '#lib/registry/lib/ripple.js';
  import { cn } from '#lib/utils.js';

  let {
    ref = $bindable(null),
    class: className,
    ...restProps
  }: PaginationPrimitive.NextButtonProps = $props();
</script>

<PaginationPrimitive.NextButton
  bind:ref
  aria-label="Go to next page"
  class={cn(
    buttonVariants({ variant: 'text', size: 'sm' }),
    'max-sm:w-10 max-sm:px-0 sm:ps-4 sm:pe-3',
    className,
  )}
  {@attach ripple}
  {...restProps}
>
  <span class="hidden sm:block">Next</span>
  <Icon icon={chevronRightIcon} data-icon="inline-end" class="rtl:-scale-x-100" />
</PaginationPrimitive.NextButton>
